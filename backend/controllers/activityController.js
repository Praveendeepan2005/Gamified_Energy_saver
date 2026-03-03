const QuizModel = require('../models/QuizModel');
const ActivityModel = require('../models/ActivityModel');
const FamilyModel = require('../models/FamilyModel');
const ScoringService = require('../services/scoringService');

class ActivityController {
    // --- Quizzes ---
    static async getQuizzes(req, res, next) {
        try {
            if (!req.family) return res.status(401).json({ error: 'Authentication required' });
            const familyId = req.family.id;
            const quizzes = await QuizModel.getAllAvailableForFamily(familyId);
            res.status(200).json(quizzes);
        } catch (error) {
            next(error);
        }
    }

    static async getQuizQuestions(req, res, next) {
        try {
            const { id } = req.params;
            const questions = await QuizModel.getQuestions(id);
            res.status(200).json(questions);
        } catch (error) {
            next(error);
        }
    }

    static async submitQuiz(req, res, next) {
        try {
            if (!req.family) return res.status(401).json({ error: 'Authentication required' });
            const familyId = req.family.id;
            const { quizId, score, answers } = req.body;

            // Calculate points
            const points = score * 20; // Example: 20 points per correct answer
            const badge = score >= 3 ? 'Energy Scholar' : null;

            await QuizModel.submitCompletion(familyId, quizId, score, badge);
            await FamilyModel.updateScore(familyId, points);
            const levelInfo = await ScoringService.updateLevel(familyId);

            res.status(200).json({
                message: 'Quiz submitted successfully',
                pointsEarned: points,
                badgeEarned: badge,
                score,
                ...levelInfo
            });
        } catch (error) {
            next(error);
        }
    }

    // --- Predictions ---
    static async submitPrediction(req, res, next) {
        try {
            if (!req.family) return res.status(401).json({ error: 'Authentication required' });
            const familyId = req.family.id;
            const { targetDate, predictedTrend } = req.body;

            await ActivityModel.createPrediction(familyId, targetDate, predictedTrend);

            res.status(201).json({
                message: 'Prediction saved successfully'
            });
        } catch (error) {
            next(error);
        }
    }

    static async getPredictions(req, res, next) {
        try {
            if (!req.family) return res.status(401).json({ error: 'Authentication required' });
            const familyId = req.family.id;
            const predictions = await ActivityModel.getPredictions(familyId);
            res.status(200).json(predictions);
        } catch (error) {
            next(error);
        }
    }

    // --- Streak Boosters ---
    static async acceptStreakBooster(req, res, next) {
        try {
            if (!req.family) return res.status(401).json({ error: 'Authentication required' });
            const familyId = req.family.id;
            const { targetDate } = req.body;

            await ActivityModel.acceptStreakBooster(familyId, targetDate);

            res.status(201).json({
                message: 'Streak Booster accepted! Maintain your streak to earn bonus points.'
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = ActivityController;
