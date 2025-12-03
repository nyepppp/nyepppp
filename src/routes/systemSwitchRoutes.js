const express = require('express');
const router = express.Router();
const systemSwitchController = require('../controllers/systemSwitchController');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/', authenticate, authorize('admin', 'operator', 'viewer'), systemSwitchController.getAllSwitches);
router.get('/name/:name', authenticate, authorize('admin', 'operator', 'viewer'), systemSwitchController.getSwitchByName);
router.get('/:id', authenticate, authorize('admin', 'operator', 'viewer'), systemSwitchController.getSwitchById);

router.post('/', authenticate, authorize('admin'), systemSwitchController.createSwitch);
router.put('/:id', authenticate, authorize('admin'), systemSwitchController.updateSwitch);

router.post('/:id/toggle', authenticate, authorize('admin'), systemSwitchController.toggleSwitch);
router.post('/:id/enable', authenticate, authorize('admin'), systemSwitchController.enableSwitch);
router.post('/:id/disable', authenticate, authorize('admin'), systemSwitchController.disableSwitch);

module.exports = router;
