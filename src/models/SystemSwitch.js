const mongoose = require('mongoose');

const systemSwitchSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    featureName: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      default: null,
    },
    isEnabled: {
      type: Boolean,
      default: true,
    },
    riskLevel: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium',
    },
    toggledBy: {
      type: String,
      default: null,
    },
    toggledAt: {
      type: Date,
      default: null,
    },
    affectedFeatures: [
      {
        type: String,
      },
    ],
  },
  {
    timestamps: true,
    collection: 'system_switches',
  }
);

module.exports = mongoose.model('SystemSwitch', systemSwitchSchema);
