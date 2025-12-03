const express = require('express');
const router = express.Router();
const versionManagementController = require('../controllers/versionManagementController');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/', authenticate, authorize('admin', 'technician', 'viewer'), versionManagementController.getAllVersions);
router.get('/latest/:platform', versionManagementController.getLatestVersionByPlatform);
router.get('/:id', authenticate, authorize('admin', 'technician', 'viewer'), versionManagementController.getVersionById);

router.post('/', authenticate, authorize('admin', 'technician'), versionManagementController.createVersion);
router.put('/:id', authenticate, authorize('admin', 'technician'), versionManagementController.updateVersion);
router.delete('/:id', authenticate, authorize('admin'), versionManagementController.deleteVersion);

router.post('/:id/set-forced-update', authenticate, authorize('admin'), versionManagementController.setForcedUpdate);
router.post('/:id/disable-forced-update', authenticate, authorize('admin'), versionManagementController.disableForcedUpdate);
router.post('/:id/deactivate', authenticate, authorize('admin'), versionManagementController.deactivateVersion);

module.exports = router;
