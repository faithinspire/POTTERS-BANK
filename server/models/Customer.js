const mongoose = require('mongoose');

const CustomerSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: [true, 'Please add a first name'],
      trim: true,
    },
    lastName: {
      type: String,
      required: [true, 'Please add a last name'],
      trim: true,
    },
    email: {
      type: String,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'Please add a valid email',
      ],
    },
    phone: {
      type: String,
      required: [true, 'Please add a phone number'],
    },
    address: {
      type: String,
      required: [true, 'Please add an address'],
    },
    branch: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Branch',
      required: true,
    },
    idType: {
      type: String,
      enum: ['national_id', 'drivers_license', 'voters_card', 'passport'],
      required: [true, 'Please specify ID type'],
    },
    idNumber: {
      type: String,
      required: [true, 'Please add ID number'],
      unique: true,
    },
    idImage: {
      type: String,
      required: [true, 'Please upload ID image'],
    },
    photo: {
      type: String,
      required: [true, 'Please upload customer photo'],
    },
    guarantor: {
      name: {
        type: String,
        required: [true, 'Please add guarantor name'],
      },
      relationship: {
        type: String,
        required: [true, 'Please specify relationship with guarantor'],
      },
      phone: {
        type: String,
        required: [true, 'Please add guarantor phone number'],
      },
      address: {
        type: String,
        required: [true, 'Please add guarantor address'],
      },
      idType: {
        type: String,
        enum: ['national_id', 'drivers_license', 'voters_card', 'passport'],
        required: [true, 'Please specify guarantor ID type'],
      },
      idNumber: {
        type: String,
        required: [true, 'Please add guarantor ID number'],
      },
      idImage: {
        type: String,
        required: [true, 'Please upload guarantor ID image'],
      },
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    verificationDate: {
      type: Date,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Create customer full name virtual
CustomerSchema.virtual('fullName').get(function () {
  return `${this.firstName} ${this.lastName}`;
});

// Reverse populate with virtuals
CustomerSchema.virtual('loans', {
  ref: 'Loan',
  localField: '_id',
  foreignField: 'customer',
  justOne: false,
});

module.exports = mongoose.model('Customer', CustomerSchema);