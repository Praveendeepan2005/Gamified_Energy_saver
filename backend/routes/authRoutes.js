const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');
const { body } = require('express-validator');

// Validation middleware
const registerValidation = [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 }),
  body('family_name').trim().isLength({ min: 2 }),
  body('members').isInt({ min: 1 })
];

// Register
router.post('/register', registerValidation, AuthController.register);

// Login
router.post('/login', AuthController.login);

// Get profile (protected)
router.get('/profile', authMiddleware, AuthController.getProfile);

module.exports = router;
