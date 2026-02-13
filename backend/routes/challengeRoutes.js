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

module.exports = router;
