const mongoose = require('mongoose');

const promptTemplateSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      index: true,
    },
    featureName: {
      type: String,
      required: true,
    },
    templateContent: {
      type: String,
      required: true,
    },
    version: {
      type: Number,
      default: 1,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    description: {
      type: String,
      default: null,
    },
    language: {
      type: String,
      enum: ['en', 'zh', 'ja', 'ko'],
      default: 'en',
    },
  },
  {
    timestamps: true,
    collection: 'prompt_templates',
  }
);

promptTemplateSchema.index({ featureName: 1, isActive: 1 });

module.exports = mongoose.model('PromptTemplate', promptTemplateSchema);
