const mongoose = require('mongoose');

const modelConfigurationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    provider: {
      type: String,
      enum: ['openai', 'deepseek', 'qwen', 'custom'],
      required: true,
    },
    apiKey: {
      type: String,
      required: true,
      select: false,
    },
    apiEndpoint: {
      type: String,
      required: true,
    },
    keyExpiryDate: {
      type: Date,
      default: null,
    },
    remainingTokens: {
      type: Number,
      default: 0,
    },
    totalTokens: {
      type: Number,
      default: 0,
    },
    tokenCost: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    metadata: {
      type: Map,
      of: String,
      default: new Map(),
    },
  },
  {
    timestamps: true,
    collection: 'model_configurations',
  }
);

module.exports = mongoose.model('ModelConfiguration', modelConfigurationSchema);
