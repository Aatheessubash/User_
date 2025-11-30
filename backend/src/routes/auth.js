const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const upload = require('../middleware/upload');
const authController = require('../controllers/authController');
const authenticate = require('../middleware/auth');

router.post('/register', upload.single('profile_image'), [
  body('name').isLength({ min: 3 }).withMessage('Name must be at least 3 chars'),
  body('email').isEmail().withMessage('Valid email required'),
  body('phone').optional().isLength({ min: 10, max: 15 }).withMessage('Phone length invalid'),
  body('pincode').optional().isLength({ min: 4, max: 10 }).withMessage('Pincode length invalid'),
  body('password').isLength({ min: 6 }).withMessage('Password min 6 chars').matches(/\d/).withMessage('Password must contain a number')
], authController.register);

router.post('/login', [
  body('identifier').notEmpty().withMessage('Email or phone required'),
  body('password').notEmpty().withMessage('Password required')
], authController.login);

router.post('/refresh', authController.refreshToken);
router.post('/logout', authenticate, authController.logout);

router.post('/forgot-password', [
  body('email').isEmail().withMessage('Valid email required')
], authController.forgotPassword);

router.post('/verify-otp', [
  body('email').isEmail().withMessage('Valid email required'),
  body('otp').isLength({ min: 6, max: 6 }).withMessage('OTP must be 6 digits')
], authController.verifyOTP);

router.post('/reset-password', [
  body('email').isEmail().withMessage('Valid email required'),
  body('otp').isLength({ min: 6, max: 6 }).withMessage('OTP must be 6 digits'),
  body('newPassword').isLength({ min: 6 }).withMessage('Password min 6 chars')
], authController.resetPassword);

module.exports = router;
