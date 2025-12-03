const mongoose = require('mongoose');

const analyticsSchema = new mongoose.Schema(
  {
    date: {
      type: Date,
      required: true,
      index: true,
    },
    dau: {
      type: Number,
      default: 0,
    },
    mau: {
      type: Number,
      default: 0,
    },
    totalApiCalls: {
      type: Number,
      default: 0,
    },
    userConversionRate: {
      type: Number,
      default: 0,
    },
    tokenConsumption: {
      type: Number,
      default: 0,
    },
    totalCost: {
      type: Number,
      default: 0,
    },
    monthlyBudget: {
      type: Number,
      default: 0,
    },
    budgetAlerts: [
      {
        threshold: Number,
        triggered: Boolean,
        triggeredAt: Date,
      },
    ],
    featureUsage: {
      type: Map,
      of: Number,
      default: new Map(),
    },
    wordProcessorToggleRate: {
      type: Number,
      default: 0,
    },
    screenshotUsageFrequency: {
      type: Number,
      default: 0,
    },
    apiFailureRate: {
      type: Number,
      default: 0,
    },
    avgResponseLatency: {
      type: Number,
      default: 0,
    },
    clientErrorCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
    collection: 'analytics',
  }
);

analyticsSchema.index({ date: -1 });

module.exports = mongoose.model('Analytics', analyticsSchema);
