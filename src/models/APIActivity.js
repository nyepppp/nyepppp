const mongoose = require('mongoose');

const apiActivitySchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
      index: true,
    },
    endpoint: {
      type: String,
      required: true,
    },
    method: {
      type: String,
      enum: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
      required: true,
    },
    statusCode: {
      type: Number,
      required: true,
    },
    responseTime: {
      type: Number,
      default: 0,
    },
    errorMessage: {
      type: String,
      default: null,
    },
    clientErrorDetails: {
      type: Map,
      of: String,
      default: new Map(),
    },
  },
  {
    timestamps: true,
    collection: 'api_activities',
  }
);

apiActivitySchema.index({ userId: 1, createdAt: -1 });
apiActivitySchema.index({ statusCode: 1, createdAt: -1 });

module.exports = mongoose.model('APIActivity', apiActivitySchema);
