const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/', authenticate, authorize('admin', 'operator', 'technician', 'viewer'), userController.getAllUsers);
router.get('/uid/:uid', authenticate, authorize('admin', 'operator', 'viewer'), userController.getUserByUID);
router.get('/:id', authenticate, authorize('admin', 'operator', 'viewer'), userController.getUserById);
router.get('/:id/token-consumption', authenticate, authorize('admin', 'operator', 'viewer'), userController.getUserTokenConsumption);

router.post('/', authenticate, authorize('admin', 'operator'), userController.createUser);
router.put('/:id', authenticate, authorize('admin', 'operator'), userController.updateUser);

router.post('/:id/freeze', authenticate, authorize('admin'), userController.freezeUser);
router.post('/:id/unfreeze', authenticate, authorize('admin'), userController.unfreezeUser);

router.get('/:id/export', authenticate, authorize('admin', 'operator'), userController.exportUsersCSV);

module.exports = router;
