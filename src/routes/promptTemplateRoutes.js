const express = require('express');
const router = express.Router();
const promptTemplateController = require('../controllers/promptTemplateController');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/', authenticate, authorize('admin', 'technician', 'viewer'), promptTemplateController.getAllTemplates);
router.get('/feature/:featureName', authenticate, authorize('admin', 'technician', 'viewer'), promptTemplateController.getTemplatesByFeatureName);
router.get('/:id', authenticate, authorize('admin', 'technician', 'viewer'), promptTemplateController.getTemplateById);

router.post('/', authenticate, authorize('admin', 'technician'), promptTemplateController.createTemplate);
router.put('/:id', authenticate, authorize('admin', 'technician'), promptTemplateController.updateTemplate);
router.delete('/:id', authenticate, authorize('admin'), promptTemplateController.deleteTemplate);

router.post('/:id/deactivate', authenticate, authorize('admin', 'technician'), promptTemplateController.deactivateTemplate);
router.post('/:id/activate', authenticate, authorize('admin', 'technician'), promptTemplateController.activateTemplate);

module.exports = router;
