const express = require('express');
const router = express.Router();
const EnergyController = require('../controllers/energyController');
const authMiddleware = require('../middleware/authMiddleware');

// All routes are protected
router.use(authMiddleware);

// Log energy usage
router.post('/log', EnergyController.logEnergy);

// Get energy history
router.get('/history', EnergyController.getHistory);

// Get weekly statistics
router.get('/weekly-stats', EnergyController.getWeeklyStats);

// Get logs by date range
router.get('/date-range', EnergyController.getByDateRange);

module.exports = router;
