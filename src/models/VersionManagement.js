const mongoose = require('mongoose');

const versionManagementSchema = new mongoose.Schema(
  {
    versionNumber: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    platform: {
      type: String,
      enum: ['ios', 'android', 'web', 'desktop'],
      required: true,
    },
    releaseDate: {
      type: Date,
      default: Date.now,
    },
    description: {
      type: String,
      default: null,
    },
    isForced: {
      type: Boolean,
      default: false,
    },
    forcedUpdateMessage: {
      type: String,
      default: null,
    },
    minSupportedVersion: {
      type: String,
      default: null,
    },
    downloadUrl: {
      type: String,
      default: null,
    },
    changeLog: [
      {
        type: String,
      },
    ],
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    collection: 'version_management',
  }
);

versionManagementSchema.index({ platform: 1, releaseDate: -1 });

module.exports = mongoose.model('VersionManagement', versionManagementSchema);
