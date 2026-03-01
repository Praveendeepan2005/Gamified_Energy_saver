const express = require('express');
const router = express.Router();
const ChallengeController = require('../controllers/challengeController');
const authMiddleware = require('../middleware/authMiddleware');

// Get active challenges (public or protected)
router.get('/active', authMiddleware, ChallengeController.getActive);

// Get all challenges
router.get('/all', authMiddleware, ChallengeController.getAll);

// Create challenge (protected)
router.post('/create', authMiddleware, ChallengeController.create);

// Get activity heatmap data for the logged-in family
router.get('/heatmap', authMiddleware, ChallengeController.getHeatmap);

module.exports = router;
