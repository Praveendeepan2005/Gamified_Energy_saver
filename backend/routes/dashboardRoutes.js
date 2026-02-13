const express = require('express');
const router = express.Router();
const DashboardController = require('../controllers/dashboardController');
const authMiddleware = require('../middleware/authMiddleware');

// All routes are protected
router.use(authMiddleware);

// Get leaderboard
router.get('/leaderboard', DashboardController.getLeaderboard);

// Get family streak
router.get('/streak', DashboardController.getStreak);

// Get achievements
router.get('/achievements', DashboardController.getAchievements);

// Get dashboard summary (all data at once)
router.get('/summary', DashboardController.getDashboardSummary);

module.exports = router;
