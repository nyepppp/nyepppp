const FeatureMapping = require('../models/FeatureMapping');

const getAllMappings = async (req, res, next) => {
  try {
    const mappings = await FeatureMapping.find()
      .populate('defaultModel', 'name provider apiEndpoint')
      .populate('alternativeModels', 'name provider apiEndpoint');

    res.json({ data: mappings });
  } catch (error) {
    next(error);
  }
};

const getMappingById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const mapping = await FeatureMapping.findById(id)
      .populate('defaultModel', 'name provider apiEndpoint')
      .populate('alternativeModels', 'name provider apiEndpoint');

    if (!mapping) {
      return res.status(404).json({ message: 'Feature mapping not found' });
    }

    res.json({ data: mapping });
  } catch (error) {
    next(error);
  }
};

const getMappingByFeatureName = async (req, res, next) => {
  try {
    const { featureName } = req.params;

    const mapping = await FeatureMapping.findOne({ featureName })
      .populate('defaultModel', 'name provider apiEndpoint')
      .populate('alternativeModels', 'name provider apiEndpoint');

    if (!mapping) {
      return res.status(404).json({ message: 'Feature mapping not found' });
    }

    res.json({ data: mapping });
  } catch (error) {
    next(error);
  }
};

const createMapping = async (req, res, next) => {
  try {
    const { featureName, description, defaultModel, alternativeModels } = req.body;

    const existingMapping = await FeatureMapping.findOne({ featureName });
    if (existingMapping) {
      return res.status(409).json({ message: 'Feature mapping already exists' });
    }

    const mapping = new FeatureMapping({
      featureName,
      description,
      defaultModel,
      alternativeModels: alternativeModels || [],
    });

    await mapping.save();
    await mapping.populate('defaultModel', 'name provider apiEndpoint');
    await mapping.populate('alternativeModels', 'name provider apiEndpoint');

    res.status(201).json({ data: mapping });
  } catch (error) {
    next(error);
  }
};

const updateMapping = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const mapping = await FeatureMapping.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    })
      .populate('defaultModel', 'name provider apiEndpoint')
      .populate('alternativeModels', 'name provider apiEndpoint');

    if (!mapping) {
      return res.status(404).json({ message: 'Feature mapping not found' });
    }

    res.json({ data: mapping });
  } catch (error) {
    next(error);
  }
};

const deleteMapping = async (req, res, next) => {
  try {
    const { id } = req.params;

    const mapping = await FeatureMapping.findByIdAndDelete(id);

    if (!mapping) {
      return res.status(404).json({ message: 'Feature mapping not found' });
    }

    res.json({ message: 'Feature mapping deleted successfully' });
  } catch (error) {
    next(error);
  }
};

const toggleMapping = async (req, res, next) => {
  try {
    const { id } = req.params;

    const mapping = await FeatureMapping.findById(id);

    if (!mapping) {
      return res.status(404).json({ message: 'Feature mapping not found' });
    }

    mapping.isEnabled = !mapping.isEnabled;
    await mapping.save();

    res.json({ data: mapping, message: 'Feature mapping toggled successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllMappings,
  getMappingById,
  getMappingByFeatureName,
  createMapping,
  updateMapping,
  deleteMapping,
  toggleMapping,
};
