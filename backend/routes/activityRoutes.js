const express = require('express');
const router = express.Router();
const ActivityController = require('../controllers/activityController');
const authMiddleware = require('../middleware/authMiddleware');

// Quizzes
router.get('/quizzes', authMiddleware, ActivityController.getQuizzes);
router.get('/quizzes/:id/questions', authMiddleware, ActivityController.getQuizQuestions);
router.post('/quizzes/submit', authMiddleware, ActivityController.submitQuiz);

// Predictions
router.post('/predictions', authMiddleware, ActivityController.submitPrediction);
router.get('/predictions', authMiddleware, ActivityController.getPredictions);

// Streak Boosters
router.post('/streak-boosters/accept', authMiddleware, ActivityController.acceptStreakBooster);

module.exports = router;
