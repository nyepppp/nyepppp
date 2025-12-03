const express = require('express');
const router = express.Router();
const adminUserController = require('../controllers/adminUserController');
const { authenticate, authorize } = require('../middleware/auth');

router.post('/login', adminUserController.loginAdminUser);

router.get('/', authenticate, authorize('admin'), adminUserController.getAllAdminUsers);
router.get('/:id', authenticate, authorize('admin'), adminUserController.getAdminUserById);

router.post('/', authenticate, authorize('admin'), adminUserController.createAdminUser);
router.put('/:id', authenticate, authorize('admin'), adminUserController.updateAdminUser);
router.delete('/:id', authenticate, authorize('admin'), adminUserController.deleteAdminUser);

router.post('/:id/deactivate', authenticate, authorize('admin'), adminUserController.deactivateAdminUser);

module.exports = router;
