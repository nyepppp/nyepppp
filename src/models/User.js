const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    uid: {
      type: String,
      unique: true,
      required: true,
      index: true,
    },
    email: {
      type: String,
      unique: true,
      required: true,
      lowercase: true,
      match: /.+\@.+\..+/,
    },
    phone: {
      type: String,
      default: null,
    },
    registrationTime: {
      type: Date,
      default: Date.now,
    },
    lastActiveTime: {
      type: Date,
      default: Date.now,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isFrozen: {
      type: Boolean,
      default: false,
    },
    frozenReason: {
      type: String,
      default: null,
    },
    frozenTime: {
      type: Date,
      default: null,
    },
    unfrozemTime: {
      type: Date,
      default: null,
    },
    tokenBalance: {
      type: Number,
      default: 0,
    },
    totalTokenConsumed: {
      type: Number,
      default: 0,
    },
    monthlyTokenConsumed: {
      type: Number,
      default: 0,
    },
    billingCycle: {
      startDate: {
        type: Date,
        default: null,
      },
      endDate: {
        type: Date,
        default: null,
      },
    },
    metadata: {
      type: Map,
      of: String,
      default: new Map(),
    },
  },
  {
    timestamps: true,
    collection: 'users',
  }
);

userSchema.index({ registrationTime: -1 });
userSchema.index({ lastActiveTime: -1 });

module.exports = mongoose.model('User', userSchema);
