const express = require('express');
const router = express.Router();
const ProfileController = require('../controllers/profileController');
const AuthController = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');

/**
 * @route   GET /api/profile/summary
 * @desc    Get comprehensive family profile performance
 * @access  Private
 */
router.get('/summary', authMiddleware, ProfileController.getProfileSummary);

/**
 * @route   POST /api/profile/change-password
 * @desc    Update family password (requires authentication)
 * @access  Private
 */
router.post('/change-password', authMiddleware, AuthController.changePassword);

module.exports = router;
