const ModelConfiguration = require('../models/ModelConfiguration');

const getAllConfigurations = async (req, res, next) => {
  try {
    const { page = 1, limit = 20 } = req.query;

    const skip = (page - 1) * limit;

    const configurations = await ModelConfiguration.find()
      .skip(skip)
      .limit(parseInt(limit));
    const total = await ModelConfiguration.countDocuments();

    res.json({
      data: configurations,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

const getConfigurationById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const config = await ModelConfiguration.findById(id);

    if (!config) {
      return res.status(404).json({ message: 'Configuration not found' });
    }

    res.json({ data: config });
  } catch (error) {
    next(error);
  }
};

const createConfiguration = async (req, res, next) => {
  try {
    const { name, provider, apiKey, apiEndpoint, keyExpiryDate, totalTokens } = req.body;

    const existingConfig = await ModelConfiguration.findOne({ name });
    if (existingConfig) {
      return res.status(409).json({ message: 'Configuration already exists' });
    }

    const config = new ModelConfiguration({
      name,
      provider,
      apiKey,
      apiEndpoint,
      keyExpiryDate,
      totalTokens,
      remainingTokens: totalTokens,
    });

    await config.save();
    res.status(201).json({ data: config });
  } catch (error) {
    next(error);
  }
};

const updateConfiguration = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const config = await ModelConfiguration.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!config) {
      return res.status(404).json({ message: 'Configuration not found' });
    }

    res.json({ data: config });
  } catch (error) {
    next(error);
  }
};

const deleteConfiguration = async (req, res, next) => {
  try {
    const { id } = req.params;

    const config = await ModelConfiguration.findByIdAndDelete(id);

    if (!config) {
      return res.status(404).json({ message: 'Configuration not found' });
    }

    res.json({ message: 'Configuration deleted successfully' });
  } catch (error) {
    next(error);
  }
};

const updateTokens = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { tokensToAdd } = req.body;

    const config = await ModelConfiguration.findById(id);

    if (!config) {
      return res.status(404).json({ message: 'Configuration not found' });
    }

    config.totalTokens += tokensToAdd;
    config.remainingTokens += tokensToAdd;

    await config.save();

    res.json({ data: config, message: 'Tokens updated successfully' });
  } catch (error) {
    next(error);
  }
};

const getTokenStatus = async (req, res, next) => {
  try {
    const { id } = req.params;

    const config = await ModelConfiguration.findById(id);

    if (!config) {
      return res.status(404).json({ message: 'Configuration not found' });
    }

    res.json({
      data: {
        name: config.name,
        provider: config.provider,
        totalTokens: config.totalTokens,
        remainingTokens: config.remainingTokens,
        usedTokens: config.totalTokens - config.remainingTokens,
        keyExpiryDate: config.keyExpiryDate,
        isExpired: config.keyExpiryDate ? config.keyExpiryDate < new Date() : false,
        tokenCost: config.tokenCost,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllConfigurations,
  getConfigurationById,
  createConfiguration,
  updateConfiguration,
  deleteConfiguration,
  updateTokens,
  getTokenStatus,
};
