const mongoose = require('mongoose');

const LoanSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Customer',
      required: true,
    },
    branch: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Branch',
      required: true,
    },
    amount: {
      type: Number,
      required: [true, 'Please add loan amount'],
    },
    interestRate: {
      type: Number,
      required: [true, 'Please add interest rate'],
      default: 10, // 10% interest rate
    },
    duration: {
      type: Number,
      required: [true, 'Please add loan duration in days'],
    },
    totalRepayment: {
      type: Number,
      required: true,
    },
    dailyRepayment: {
      type: Number,
      required: true,
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected', 'active', 'completed', 'defaulted'],
      default: 'pending',
    },
    purpose: {
      type: String,
      required: [true, 'Please specify loan purpose'],
    },
    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    approvalDate: {
      type: Date,
    },
    rejectionReason: {
      type: String,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Calculate loan metrics before saving
LoanSchema.pre('save', function (next) {
  // Calculate total repayment amount (principal + interest)
  this.totalRepayment = this.amount + (this.amount * this.interestRate / 100);
  
  // Calculate daily repayment amount
  this.dailyRepayment = this.totalRepayment / this.duration;
  
  // Set end date based on start date and duration
  if (this.startDate) {
    const endDate = new Date(this.startDate);
    endDate.setDate(endDate.getDate() + this.duration);
    this.endDate = endDate;
  }
  
  next();
});

// Reverse populate with virtuals
LoanSchema.virtual('payments', {
  ref: 'Payment',
  localField: '_id',
  foreignField: 'loan',
  justOne: false,
});

module.exports = mongoose.model('Loan', LoanSchema);