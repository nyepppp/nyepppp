const PromptTemplate = require('../models/PromptTemplate');

const getAllTemplates = async (req, res, next) => {
  try {
    const { featureName, language, isActive } = req.query;

    const query = {};
    if (featureName) query.featureName = featureName;
    if (language) query.language = language;
    if (isActive !== undefined) query.isActive = isActive === 'true';

    const templates = await PromptTemplate.find(query).sort({ createdAt: -1 });

    res.json({ data: templates });
  } catch (error) {
    next(error);
  }
};

const getTemplateById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const template = await PromptTemplate.findById(id);

    if (!template) {
      return res.status(404).json({ message: 'Template not found' });
    }

    res.json({ data: template });
  } catch (error) {
    next(error);
  }
};

const getTemplatesByFeatureName = async (req, res, next) => {
  try {
    const { featureName } = req.params;
    const { language } = req.query;

    const query = { featureName };
    if (language) query.language = language;

    const templates = await PromptTemplate.find(query).sort({ version: -1 });

    res.json({ data: templates });
  } catch (error) {
    next(error);
  }
};

const createTemplate = async (req, res, next) => {
  try {
    const { name, featureName, templateContent, description, language } = req.body;

    const template = new PromptTemplate({
      name,
      featureName,
      templateContent,
      description,
      language: language || 'en',
      version: 1,
    });

    await template.save();
    res.status(201).json({ data: template });
  } catch (error) {
    next(error);
  }
};

const updateTemplate = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { templateContent, description } = req.body;

    const template = await PromptTemplate.findById(id);

    if (!template) {
      return res.status(404).json({ message: 'Template not found' });
    }

    if (templateContent && templateContent !== template.templateContent) {
      template.version += 1;
      template.templateContent = templateContent;
    }

    if (description) {
      template.description = description;
    }

    await template.save();

    res.json({ data: template });
  } catch (error) {
    next(error);
  }
};

const deleteTemplate = async (req, res, next) => {
  try {
    const { id } = req.params;

    const template = await PromptTemplate.findByIdAndDelete(id);

    if (!template) {
      return res.status(404).json({ message: 'Template not found' });
    }

    res.json({ message: 'Template deleted successfully' });
  } catch (error) {
    next(error);
  }
};

const deactivateTemplate = async (req, res, next) => {
  try {
    const { id } = req.params;

    const template = await PromptTemplate.findByIdAndUpdate(
      id,
      { isActive: false },
      { new: true }
    );

    if (!template) {
      return res.status(404).json({ message: 'Template not found' });
    }

    res.json({ data: template, message: 'Template deactivated successfully' });
  } catch (error) {
    next(error);
  }
};

const activateTemplate = async (req, res, next) => {
  try {
    const { id } = req.params;

    const template = await PromptTemplate.findByIdAndUpdate(id, { isActive: true }, { new: true });

    if (!template) {
      return res.status(404).json({ message: 'Template not found' });
    }

    res.json({ data: template, message: 'Template activated successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllTemplates,
  getTemplateById,
  getTemplatesByFeatureName,
  createTemplate,
  updateTemplate,
  deleteTemplate,
  deactivateTemplate,
  activateTemplate,
};
