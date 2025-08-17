const Payment = require('../models/Payment');
const Loan = require('../models/Loan');
const Customer = require('../models/Customer');

// @desc    Get all payments
// @route   GET /api/payments
// @access  Private
exports.getPayments = async (req, res) => {
  try {
    // For admin, get all payments
    // For sub-admin and agent, get only payments in their branch
    let query;
    
    if (req.user.role === 'admin') {
      query = Payment.find()
        .populate('loan', 'amount totalRepayment dailyRepayment')
        .populate('customer', 'firstName lastName')
        .populate('branch', 'name location')
        .populate('collectedBy', 'name role');
    } else {
      query = Payment.find({ branch: req.user.branch })
        .populate('loan', 'amount totalRepayment dailyRepayment')
        .populate('customer', 'firstName lastName')
        .populate('branch', 'name location')
        .populate('collectedBy', 'name role');
    }
    
    // Add date filtering if provided
    if (req.query.startDate && req.query.endDate) {
      query = query.find({
        paymentDate: {
          $gte: new Date(req.query.startDate),
          $lte: new Date(req.query.endDate),
        },
      });
    }
    
    const payments = await query;
    
    res.status(200).json({
      success: true,
      count: payments.length,
      data: payments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
};

// @desc    Get single payment
// @route   GET /api/payments/:id
// @access  Private
exports.getPayment = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id)
      .populate('loan', 'amount totalRepayment dailyRepayment')
      .populate('customer', 'firstName lastName')
      .populate('branch', 'name location')
      .populate('collectedBy', 'name role');
    
    if (!payment) {
      return res.status(404).json({
        success: false,
        message: 'Payment not found',
      });
    }
    
    // Check if user has access to this payment
    if (req.user.role !== 'admin' && payment.branch.toString() !== req.user.branch.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this payment',
      });
    }
    
    res.status(200).json({
      success: true,
      data: payment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
};

// @desc    Create new payment
// @route   POST /api/payments
// @access  Private
exports.createPayment = async (req, res) => {
  try {
    // Check if loan exists and is active
    const loan = await Loan.findById(req.body.loan);
    
    if (!loan) {
      return res.status(404).json({
        success: false,
        message: 'Loan not found',
      });
    }
    
    if (loan.status !== 'active') {
      return res.status(400).json({
        success: false,
        message: `Cannot collect payment for ${loan.status} loan`,
      });
    }
    
    // Check if customer exists
    const customer = await Customer.findById(req.body.customer);
    
    if (!customer) {
      return res.status(404).json({
        success: false,
        message: 'Customer not found',
      });
    }
    
    // Verify customer matches loan
    if (loan.customer.toString() !== customer._id.toString()) {
      return res.status(400).json({
        success: false,
        message: 'Customer does not match loan',
      });
    }
    
    // Set branch to loan's branch
    req.body.branch = loan.branch;
    
    // Set collected by to current user
    req.body.collectedBy = req.user.id;
    
    const payment = await Payment.create(req.body);
    
    // Check if loan is fully paid
    const totalPaid = await Payment.aggregate([
      { $match: { loan: loan._id } },
      { $group: { _id: null, total: { $sum: '$amount' } } },
    ]);
    
    const paidAmount = totalPaid.length > 0 ? totalPaid[0].total : 0;
    
    // If fully paid, update loan status to completed
    if (paidAmount >= loan.totalRepayment) {
      await Loan.findByIdAndUpdate(loan._id, { status: 'completed' });
    }
    
    res.status(201).json({
      success: true,
      data: payment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
};

// @desc    Get payments by loan
// @route   GET /api/loans/:loanId/payments
// @access  Private
exports.getLoanPayments = async (req, res) => {
  try {
    const loan = await Loan.findById(req.params.loanId);
    
    if (!loan) {
      return res.status(404).json({
        success: false,
        message: 'Loan not found',
      });
    }
    
    // Check if user has access to this loan
    if (req.user.role !== 'admin' && loan.branch.toString() !== req.user.branch.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access payments for this loan',
      });
    }
    
    const payments = await Payment.find({ loan: req.params.loanId })
      .populate('collectedBy', 'name role');
    
    res.status(200).json({
      success: true,
      count: payments.length,
      data: payments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
};

// @desc    Get payment summary
// @route   GET /api/payments/summary
// @access  Private
exports.getPaymentSummary = async (req, res) => {
  try {
    // Set default date range to today
    const today = new Date();
    const startDate = req.query.startDate ? new Date(req.query.startDate) : new Date(today.setHours(0, 0, 0, 0));
    const endDate = req.query.endDate ? new Date(req.query.endDate) : new Date(today.setHours(23, 59, 59, 999));
    
    // Build match criteria
    const matchCriteria = {
      paymentDate: { $gte: startDate, $lte: endDate },
    };
    
    // For non-admin users, filter by branch
    if (req.user.role !== 'admin') {
      matchCriteria.branch = req.user.branch;
    }
    
    // Aggregate payments
    const summary = await Payment.aggregate([
      { $match: matchCriteria },
      { $group: {
        _id: null,
        totalAmount: { $sum: '$amount' },
        count: { $sum: 1 },
      }},
    ]);
    
    // Get payment methods breakdown
    const methodBreakdown = await Payment.aggregate([
      { $match: matchCriteria },
      { $group: {
        _id: '$paymentMethod',
        amount: { $sum: '$amount' },
        count: { $sum: 1 },
      }},
    ]);
    
    // Get branch breakdown for admin
    let branchBreakdown = [];
    if (req.user.role === 'admin') {
      branchBreakdown = await Payment.aggregate([
        { $match: matchCriteria },
        { $lookup: {
          from: 'branches',
          localField: 'branch',
          foreignField: '_id',
          as: 'branchInfo',
        }},
        { $unwind: '$branchInfo' },
        { $group: {
          _id: '$branch',
          branchName: { $first: '$branchInfo.name' },
          amount: { $sum: '$amount' },
          count: { $sum: 1 },
        }},
      ]);
    }
    
    res.status(200).json({
      success: true,
      data: {
        summary: summary.length > 0 ? summary[0] : { totalAmount: 0, count: 0 },
        methodBreakdown,
        branchBreakdown,
        dateRange: { startDate, endDate },
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
};