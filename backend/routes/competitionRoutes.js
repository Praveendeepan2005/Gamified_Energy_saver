const express = require('express');
const router = express.Router();
const CompetitionController = require('../controllers/competitionController');
const authMiddleware = require('../middleware/authMiddleware');

// All routes are protected
router.use(authMiddleware);

// Create competition
router.post('/create', CompetitionController.create);

// Get active competitions
router.get('/active', CompetitionController.getActive);

// Join competition
router.post('/join', CompetitionController.join);

// Get competition leaderboard
router.get('/:competition_id/leaderboard', CompetitionController.getLeaderboard);

module.exports = router;
