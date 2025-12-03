const express = require('express');
const router = express.Router();
const modelConfigController = require('../controllers/modelConfigController');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/', authenticate, authorize('admin', 'technician', 'viewer'), modelConfigController.getAllConfigurations);
router.get('/:id', authenticate, authorize('admin', 'technician', 'viewer'), modelConfigController.getConfigurationById);
router.get('/:id/token-status', authenticate, authorize('admin', 'technician', 'viewer'), modelConfigController.getTokenStatus);

router.post('/', authenticate, authorize('admin', 'technician'), modelConfigController.createConfiguration);
router.put('/:id', authenticate, authorize('admin', 'technician'), modelConfigController.updateConfiguration);
router.delete('/:id', authenticate, authorize('admin'), modelConfigController.deleteConfiguration);

router.post('/:id/update-tokens', authenticate, authorize('admin', 'technician'), modelConfigController.updateTokens);

module.exports = router;
