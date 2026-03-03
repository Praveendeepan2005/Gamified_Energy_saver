const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');
const { body } = require('express-validator');

// Validation middleware
const registerValidation = [
  body('email')
    .isEmail().withMessage('Please enter a valid email address')
    .normalizeEmail(),
  body('password')
    .isLength({ min: 8 }).withMessage('Password must be at least 8 characters long')
    .matches(/[A-Z]/).withMessage('Password must contain at least one uppercase letter')
    .matches(/[a-z]/).withMessage('Password must contain at least one lowercase letter')
    .matches(/\d/).withMessage('Password must contain at least one number')
    .matches(/[@$!%*?&#]/).withMessage('Password must contain at least one special character (@$!%*?&#)'),
  body('family_name')
    .trim()
    .notEmpty().withMessage('Family name is required')
    .isLength({ min: 2 }).withMessage('Family name must be at least 2 characters long'),
  body('members')
    .isInt({ min: 1, max: 20 }).withMessage('Number of members must be between 1 and 20'),
  body('agreedToTerms')
    .custom(value => value === true || value === 'true').withMessage('You must agree to the Terms and Conditions')
];

const loginValidation = [
  body('email')
    .isEmail().withMessage('Please enter a valid email address')
    .normalizeEmail(),
  body('password')
    .notEmpty().withMessage('Password is required')
];

// Register
router.post('/register', registerValidation, AuthController.register);

// Login
router.post('/login', loginValidation, AuthController.login);

// Get profile (protected)
router.get('/profile', authMiddleware, AuthController.getProfile);

const resetPasswordValidation = [
  body('email')
    .isEmail().withMessage('Please enter a valid email address')
    .normalizeEmail(),
  body('newPassword')
    .isLength({ min: 8 }).withMessage('Password must be at least 8 characters long')
    .matches(/[A-Z]/).withMessage('Password must contain at least one uppercase letter')
    .matches(/[a-z]/).withMessage('Password must contain at least one lowercase letter')
    .matches(/\d/).withMessage('Password must contain at least one number')
    .matches(/[@$!%*?&#]/).withMessage('Password must contain at least one special character (@$!%*?&#)')
];

// Forgot / Reset Password
router.post('/reset-password', resetPasswordValidation, AuthController.resetPassword);

module.exports = router;
