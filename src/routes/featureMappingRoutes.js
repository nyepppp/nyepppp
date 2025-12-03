const express = require('express');
const router = express.Router();
const featureMappingController = require('../controllers/featureMappingController');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/', authenticate, authorize('admin', 'technician', 'viewer'), featureMappingController.getAllMappings);
router.get('/feature/:featureName', authenticate, authorize('admin', 'technician', 'viewer'), featureMappingController.getMappingByFeatureName);
router.get('/:id', authenticate, authorize('admin', 'technician', 'viewer'), featureMappingController.getMappingById);

router.post('/', authenticate, authorize('admin', 'technician'), featureMappingController.createMapping);
router.put('/:id', authenticate, authorize('admin', 'technician'), featureMappingController.updateMapping);
router.delete('/:id', authenticate, authorize('admin'), featureMappingController.deleteMapping);

router.post('/:id/toggle', authenticate, authorize('admin', 'technician'), featureMappingController.toggleMapping);

module.exports = router;
