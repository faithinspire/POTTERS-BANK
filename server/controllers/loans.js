const Loan = require('../models/Loan');
const Customer = require('../models/Customer');

// @desc    Get all loans
// @route   GET /api/loans
// @access  Private
exports.getLoans = async (req, res) => {
  try {
    // For admin, get all loans
    // For sub-admin and agent, get only loans in their branch
    let query;
    
    if (req.user.role === 'admin') {
      query = Loan.find()
        .populate('customer', 'firstName lastName')
        .populate('branch', 'name location')
        .populate('approvedBy', 'name role')
        .populate('createdBy', 'name role');
    } else {
      query = Loan.find({ branch: req.user.branch })
        .populate('customer', 'firstName lastName')
        .populate('branch', 'name location')
        .populate('approvedBy', 'name role')
        .populate('createdBy', 'name role');
    }
    
    const loans = await query;
    
    res.status(200).json({
      success: true,
      count: loans.length,
      data: loans,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
};

// @desc    Get single loan
// @route   GET /api/loans/:id
// @access  Private
exports.getLoan = async (req, res) => {
  try {
    const loan = await Loan.findById(req.params.id)
      .populate('customer', 'firstName lastName phone address')
      .populate('branch', 'name location')
      .populate('approvedBy', 'name role')
      .populate('createdBy', 'name role');
    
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
        message: 'Not authorized to access this loan',
      });
    }
    
    res.status(200).json({
      success: true,
      data: loan,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
};

// @desc    Create new loan
// @route   POST /api/loans
// @access  Private
exports.createLoan = async (req, res) => {
  try {
    // Check if customer exists and is verified
    const customer = await Customer.findById(req.body.customer);
    
    if (!customer) {
      return res.status(404).json({
        success: false,
        message: 'Customer not found',
      });
    }
    
    if (!customer.isVerified) {
      return res.status(400).json({
        success: false,
        message: 'Customer ID must be verified before creating a loan',
      });
    }
    
    // Set branch to customer's branch
    req.body.branch = customer.branch;
    
    // Set created by to current user
    req.body.createdBy = req.user.id;
    
    // Set start date to today if not provided
    if (!req.body.startDate) {
      req.body.startDate = Date.now();
    }
    
    const loan = await Loan.create(req.body);
    
    res.status(201).json({
      success: true,
      data: loan,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
};

// @desc    Update loan
// @route   PUT /api/loans/:id
// @access  Private
exports.updateLoan = async (req, res) => {
  try {
    let loan = await Loan.findById(req.params.id);
    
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
        message: 'Not authorized to update this loan',
      });
    }
    
    // Prevent changing customer, branch, or createdBy
    if (req.body.customer || req.body.branch || req.body.createdBy) {
      return res.status(400).json({
        success: false,
        message: 'Cannot change customer, branch, or creator of loan',
      });
    }
    
    loan = await Loan.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    
    res.status(200).json({
      success: true,
      data: loan,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
};

// @desc    Approve or reject loan
// @route   PUT /api/loans/:id/approval
// @access  Private/Admin/Sub-Admin
exports.approveLoan = async (req, res) => {
  try {
    const { status, rejectionReason } = req.body;
    
    if (!status || !['approved', 'rejected'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide valid approval status (approved or rejected)',
      });
    }
    
    let loan = await Loan.findById(req.params.id);
    
    if (!loan) {
      return res.status(404).json({
        success: false,
        message: 'Loan not found',
      });
    }
    
    // Check if user has access to this loan
    if (req.user.role === 'agent' || 
        (req.user.role === 'sub-admin' && loan.branch.toString() !== req.user.branch.toString())) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to approve/reject this loan',
      });
    }
    
    // Check if loan is already approved or rejected
    if (loan.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: `Loan is already ${loan.status}`,
      });
    }
    
    // Update approval status
    const updateData = {
      status,
      approvedBy: req.user.id,
      approvalDate: Date.now(),
    };
    
    // Add rejection reason if rejected
    if (status === 'rejected') {
      if (!rejectionReason) {
        return res.status(400).json({
          success: false,
          message: 'Please provide rejection reason',
        });
      }
      updateData.rejectionReason = rejectionReason;
    } else if (status === 'approved') {
      // Set status to active when approved
      updateData.status = 'active';
    }
    
    loan = await Loan.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });
    
    res.status(200).json({
      success: true,
      data: loan,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
};