const Branch = require('../models/Branch');
const User = require('../models/User');

// @desc    Get all branches
// @route   GET /api/branches
// @access  Private
exports.getBranches = async (req, res) => {
  try {
    // For admin, get all branches
    // For sub-admin and agent, get only their assigned branch
    let query;
    
    if (req.user.role === 'admin') {
      query = Branch.find();
    } else {
      query = Branch.find({ _id: req.user.branch });
    }
    
    const branches = await query;
    
    res.status(200).json({
      success: true,
      count: branches.length,
      data: branches,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
};

// @desc    Get single branch
// @route   GET /api/branches/:id
// @access  Private
exports.getBranch = async (req, res) => {
  try {
    const branch = await Branch.findById(req.params.id);
    
    if (!branch) {
      return res.status(404).json({
        success: false,
        message: 'Branch not found',
      });
    }
    
    // Check if user has access to this branch
    if (req.user.role !== 'admin' && req.user.branch.toString() !== branch._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this branch',
      });
    }
    
    res.status(200).json({
      success: true,
      data: branch,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
};

// @desc    Create new branch
// @route   POST /api/branches
// @access  Private/Admin
exports.createBranch = async (req, res) => {
  try {
    const { name, location, address, phone, manager, isActive } = req.body;
    
    // Create branch
    const branch = await Branch.create({
      name,
      location,
      address,
      phone,
      manager,
      isActive,
    });
    
    res.status(201).json({
      success: true,
      data: branch,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
};

// @desc    Update branch
// @route   PUT /api/branches/:id
// @access  Private/Admin
exports.updateBranch = async (req, res) => {
  try {
    let branch = await Branch.findById(req.params.id);
    
    if (!branch) {
      return res.status(404).json({
        success: false,
        message: 'Branch not found',
      });
    }
    
    branch = await Branch.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    
    res.status(200).json({
      success: true,
      data: branch,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
};

// @desc    Delete branch
// @route   DELETE /api/branches/:id
// @access  Private/Admin
exports.deleteBranch = async (req, res) => {
  try {
    const branch = await Branch.findById(req.params.id);
    
    if (!branch) {
      return res.status(404).json({
        success: false,
        message: 'Branch not found',
      });
    }
    
    // Check if branch has associated users
    const users = await User.countDocuments({ branch: req.params.id });
    
    if (users > 0) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete branch with associated users',
      });
    }
    
    await branch.remove();
    
    res.status(200).json({
      success: true,
      data: {},
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
};

// @desc    Get branch analytics
// @route   GET /api/branches/:id/analytics
// @access  Private
exports.getBranchAnalytics = async (req, res) => {
  try {
    const branch = await Branch.findById(req.params.id);
    
    if (!branch) {
      return res.status(404).json({
        success: false,
        message: 'Branch not found',
      });
    }
    
    // Check if user has access to this branch
    if (req.user.role !== 'admin' && req.user.branch.toString() !== branch._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this branch',
      });
    }
    
    // Populate branch with related data
    await branch.populate([
      { path: 'staff', select: 'name role' },
      { path: 'customers', select: 'firstName lastName' },
      { path: 'loans', select: 'amount status' },
    ]);
    
    // Calculate analytics
    const analytics = {
      totalStaff: branch.staff.length,
      totalCustomers: branch.customers.length,
      totalLoans: branch.loans.length,
      activeLoans: branch.loans.filter(loan => loan.status === 'active').length,
      completedLoans: branch.loans.filter(loan => loan.status === 'completed').length,
      defaultedLoans: branch.loans.filter(loan => loan.status === 'defaulted').length,
      loanAmount: branch.loans.reduce((total, loan) => total + loan.amount, 0),
    };
    
    res.status(200).json({
      success: true,
      data: analytics,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
};