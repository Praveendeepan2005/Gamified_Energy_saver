const express = require('express');
const router = express.Router();
const ScenarioController = require('../controllers/scenarioController');
const authMiddleware = require('../middleware/authMiddleware');

// Get next available scenario for current user
router.get('/next', authMiddleware, ScenarioController.getNext);

// Submit answer
router.post('/submit', authMiddleware, ScenarioController.submitAnswer);

// Get all (could be used for library/review)
router.get('/all', authMiddleware, ScenarioController.getAll);

module.exports = router;
