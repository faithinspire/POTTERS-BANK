const mongoose = require('mongoose');

const BranchSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add a branch name'],
      unique: true,
      trim: true,
    },
    location: {
      type: String,
      required: [true, 'Please add a branch location'],
    },
    address: {
      type: String,
      required: [true, 'Please add a branch address'],
    },
    phone: {
      type: String,
      required: [true, 'Please add a branch phone number'],
    },
    manager: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Reverse populate with virtuals
BranchSchema.virtual('staff', {
  ref: 'User',
  localField: '_id',
  foreignField: 'branch',
  justOne: false,
});

BranchSchema.virtual('customers', {
  ref: 'Customer',
  localField: '_id',
  foreignField: 'branch',
  justOne: false,
});

BranchSchema.virtual('loans', {
  ref: 'Loan',
  localField: '_id',
  foreignField: 'branch',
  justOne: false,
});

module.exports = mongoose.model('Branch', BranchSchema);