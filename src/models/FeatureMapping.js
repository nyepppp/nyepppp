const mongoose = require('mongoose');

const featureMappingSchema = new mongoose.Schema(
  {
    featureName: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    description: {
      type: String,
      default: null,
    },
    defaultModel: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'ModelConfiguration',
      required: true,
    },
    alternativeModels: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'ModelConfiguration',
      },
    ],
    isEnabled: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    collection: 'feature_mappings',
  }
);

module.exports = mongoose.model('FeatureMapping', featureMappingSchema);
