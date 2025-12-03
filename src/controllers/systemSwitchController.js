const SystemSwitch = require('../models/SystemSwitch');

const getAllSwitches = async (req, res, next) => {
  try {
    const { riskLevel } = req.query;

    const query = {};
    if (riskLevel) query.riskLevel = riskLevel;

    const switches = await SystemSwitch.find(query).sort({ createdAt: -1 });

    res.json({ data: switches });
  } catch (error) {
    next(error);
  }
};

const getSwitchById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const systemSwitch = await SystemSwitch.findById(id);

    if (!systemSwitch) {
      return res.status(404).json({ message: 'Switch not found' });
    }

    res.json({ data: systemSwitch });
  } catch (error) {
    next(error);
  }
};

const getSwitchByName = async (req, res, next) => {
  try {
    const { name } = req.params;

    const systemSwitch = await SystemSwitch.findOne({ name });

    if (!systemSwitch) {
      return res.status(404).json({ message: 'Switch not found' });
    }

    res.json({ data: systemSwitch });
  } catch (error) {
    next(error);
  }
};

const createSwitch = async (req, res, next) => {
  try {
    const { name, featureName, description, riskLevel, affectedFeatures } = req.body;

    const existingSwitch = await SystemSwitch.findOne({ name });
    if (existingSwitch) {
      return res.status(409).json({ message: 'Switch already exists' });
    }

    const systemSwitch = new SystemSwitch({
      name,
      featureName,
      description,
      riskLevel: riskLevel || 'medium',
      affectedFeatures: affectedFeatures || [],
    });

    await systemSwitch.save();
    res.status(201).json({ data: systemSwitch });
  } catch (error) {
    next(error);
  }
};

const toggleSwitch = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { toggledBy } = req.body;

    const systemSwitch = await SystemSwitch.findById(id);

    if (!systemSwitch) {
      return res.status(404).json({ message: 'Switch not found' });
    }

    systemSwitch.isEnabled = !systemSwitch.isEnabled;
    systemSwitch.toggledBy = toggledBy || 'system';
    systemSwitch.toggledAt = new Date();

    await systemSwitch.save();

    res.json({
      data: systemSwitch,
      message: `Switch toggled to ${systemSwitch.isEnabled ? 'enabled' : 'disabled'}`,
    });
  } catch (error) {
    next(error);
  }
};

const enableSwitch = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { toggledBy } = req.body;

    const systemSwitch = await SystemSwitch.findById(id);

    if (!systemSwitch) {
      return res.status(404).json({ message: 'Switch not found' });
    }

    systemSwitch.isEnabled = true;
    systemSwitch.toggledBy = toggledBy || 'system';
    systemSwitch.toggledAt = new Date();

    await systemSwitch.save();

    res.json({ data: systemSwitch, message: 'Switch enabled successfully' });
  } catch (error) {
    next(error);
  }
};

const disableSwitch = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { toggledBy } = req.body;

    const systemSwitch = await SystemSwitch.findById(id);

    if (!systemSwitch) {
      return res.status(404).json({ message: 'Switch not found' });
    }

    systemSwitch.isEnabled = false;
    systemSwitch.toggledBy = toggledBy || 'system';
    systemSwitch.toggledAt = new Date();

    await systemSwitch.save();

    res.json({ data: systemSwitch, message: 'Switch disabled successfully' });
  } catch (error) {
    next(error);
  }
};

const updateSwitch = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const systemSwitch = await SystemSwitch.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!systemSwitch) {
      return res.status(404).json({ message: 'Switch not found' });
    }

    res.json({ data: systemSwitch });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllSwitches,
  getSwitchById,
  getSwitchByName,
  createSwitch,
  toggleSwitch,
  enableSwitch,
  disableSwitch,
  updateSwitch,
};
