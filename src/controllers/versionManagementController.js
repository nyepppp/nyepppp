const VersionManagement = require('../models/VersionManagement');

const getAllVersions = async (req, res, next) => {
  try {
    const { platform, isActive } = req.query;

    const query = {};
    if (platform) query.platform = platform;
    if (isActive !== undefined) query.isActive = isActive === 'true';

    const versions = await VersionManagement.find(query).sort({ releaseDate: -1 });

    res.json({ data: versions });
  } catch (error) {
    next(error);
  }
};

const getVersionById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const version = await VersionManagement.findById(id);

    if (!version) {
      return res.status(404).json({ message: 'Version not found' });
    }

    res.json({ data: version });
  } catch (error) {
    next(error);
  }
};

const getLatestVersionByPlatform = async (req, res, next) => {
  try {
    const { platform } = req.params;

    const version = await VersionManagement.findOne({
      platform,
      isActive: true,
    }).sort({ releaseDate: -1 });

    if (!version) {
      return res.status(404).json({ message: 'No active version found for this platform' });
    }

    res.json({ data: version });
  } catch (error) {
    next(error);
  }
};

const createVersion = async (req, res, next) => {
  try {
    const {
      versionNumber,
      platform,
      description,
      isForced,
      forcedUpdateMessage,
      minSupportedVersion,
      downloadUrl,
      changeLog,
    } = req.body;

    const existingVersion = await VersionManagement.findOne({
      versionNumber,
      platform,
    });

    if (existingVersion) {
      return res.status(409).json({ message: 'Version already exists for this platform' });
    }

    const version = new VersionManagement({
      versionNumber,
      platform,
      description,
      isForced: isForced || false,
      forcedUpdateMessage,
      minSupportedVersion,
      downloadUrl,
      changeLog: changeLog || [],
    });

    await version.save();
    res.status(201).json({ data: version });
  } catch (error) {
    next(error);
  }
};

const updateVersion = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const version = await VersionManagement.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!version) {
      return res.status(404).json({ message: 'Version not found' });
    }

    res.json({ data: version });
  } catch (error) {
    next(error);
  }
};

const deleteVersion = async (req, res, next) => {
  try {
    const { id } = req.params;

    const version = await VersionManagement.findByIdAndDelete(id);

    if (!version) {
      return res.status(404).json({ message: 'Version not found' });
    }

    res.json({ message: 'Version deleted successfully' });
  } catch (error) {
    next(error);
  }
};

const setForcedUpdate = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { forcedUpdateMessage } = req.body;

    const version = await VersionManagement.findByIdAndUpdate(
      id,
      {
        isForced: true,
        forcedUpdateMessage,
      },
      { new: true }
    );

    if (!version) {
      return res.status(404).json({ message: 'Version not found' });
    }

    res.json({ data: version, message: 'Forced update enabled successfully' });
  } catch (error) {
    next(error);
  }
};

const disableForcedUpdate = async (req, res, next) => {
  try {
    const { id } = req.params;

    const version = await VersionManagement.findByIdAndUpdate(
      id,
      {
        isForced: false,
        forcedUpdateMessage: null,
      },
      { new: true }
    );

    if (!version) {
      return res.status(404).json({ message: 'Version not found' });
    }

    res.json({ data: version, message: 'Forced update disabled successfully' });
  } catch (error) {
    next(error);
  }
};

const deactivateVersion = async (req, res, next) => {
  try {
    const { id } = req.params;

    const version = await VersionManagement.findByIdAndUpdate(id, { isActive: false }, {
      new: true,
    });

    if (!version) {
      return res.status(404).json({ message: 'Version not found' });
    }

    res.json({ data: version, message: 'Version deactivated successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllVersions,
  getVersionById,
  getLatestVersionByPlatform,
  createVersion,
  updateVersion,
  deleteVersion,
  setForcedUpdate,
  disableForcedUpdate,
  deactivateVersion,
};
