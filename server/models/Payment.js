const mongoose = require('mongoose');

const PaymentSchema = new mongoose.Schema(
  {
    loan: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Loan',
      required: true,
    },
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
      required: [true, 'Please add payment amount'],
    },
    paymentDate: {
      type: Date,
      default: Date.now,
    },
    collectedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    paymentMethod: {
      type: String,
      enum: ['cash', 'bank_transfer', 'mobile_money'],
      default: 'cash',
    },
    receiptNumber: {
      type: String,
      unique: true,
    },
    notes: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

// Generate receipt number before saving
PaymentSchema.pre('save', async function (next) {
  if (!this.receiptNumber) {
    // Format: BRANCH-YYYYMMDD-XXXX (where XXXX is a sequential number)
    const date = new Date();
    const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '');
    
    // Get branch code
    const Branch = mongoose.model('Branch');
    const branch = await Branch.findById(this.branch);
    const branchCode = branch ? branch.name.substring(0, 3).toUpperCase() : 'XXX';
    
    // Get count of payments for today
    const Payment = mongoose.model('Payment');
    const todayStart = new Date(date.setHours(0, 0, 0, 0));
    const todayEnd = new Date(date.setHours(23, 59, 59, 999));
    
    const count = await Payment.countDocuments({
      branch: this.branch,
      paymentDate: { $gte: todayStart, $lte: todayEnd }
    });
    
    // Generate receipt number
    const sequentialNumber = (count + 1).toString().padStart(4, '0');
    this.receiptNumber = `${branchCode}-${dateStr}-${sequentialNumber}`;
  }
  
  next();
});

module.exports = mongoose.model('Payment', PaymentSchema);