const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/auth');
const permit = require('../middleware/role');
const upload = require('../middleware/upload');
const userController = require('../controllers/userController');

// Admin only: get all users
router.get('/', authenticate, permit('admin'), userController.getUsers);
router.get('/:id', authenticate, permit('admin'), userController.getUser);
router.put('/:id', authenticate, permit('admin'), upload.single('profile_image'), userController.updateUser);
router.delete('/:id', authenticate, permit('admin'), userController.deleteUser);
router.patch('/:id/password', authenticate, permit('admin'), userController.changeUserPassword);

module.exports = router;
