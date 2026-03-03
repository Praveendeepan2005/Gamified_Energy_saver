const ScenarioModel = require('../models/ScenarioModel');
const FamilyModel = require('../models/FamilyModel');
const ScoringService = require('../services/scoringService');

class ScenarioController {
    // Get next available scenario
    static async getNext(req, res, next) {
        try {
            if (!req.family) return res.status(401).json({ error: 'Authentication required' });
            const familyId = req.family.id;
            const scenario = await ScenarioModel.getNextForFamily(familyId);

            if (!scenario) {
                return res.status(200).json({
                    message: 'No more scenarios available!',
                    scenario: null
                });
            }

            // Don't send correct_option to frontend before they answer
            const { correct_option, ...scenarioData } = scenario;
            res.status(200).json({ scenario: scenarioData });
        } catch (error) {
            next(error);
        }
    }

    // Submit answer
    static async submitAnswer(req, res, next) {
        try {
            if (!req.family) return res.status(401).json({ error: 'Authentication required' });
            const { scenarioId, answer } = req.body;
            const familyId = req.family.id;

            const scenario = await ScenarioModel.findById(scenarioId);
            if (!scenario) {
                return res.status(404).json({ error: 'Scenario not found' });
            }

            const isCorrect = scenario.correct_option.toUpperCase() === answer.toUpperCase();

            // Save response
            await ScenarioModel.submitResponse(familyId, scenarioId, isCorrect);

            let reward = 0;
            let levelInfo = { leveledUp: false };
            if (isCorrect) {
                reward = scenario.points_reward;
                await FamilyModel.updateScore(familyId, reward);
                levelInfo = await ScoringService.updateLevel(familyId);
            }

            res.status(200).json({
                isCorrect,
                correctOption: scenario.correct_option,
                feedback: scenario.educational_feedback,
                rewardPoints: reward,
                ...levelInfo
            });
        } catch (error) {
            if (error.message.includes('UNIQUE constraint failed')) {
                return res.status(400).json({ error: 'You have already answered this scenario' });
            }
            next(error);
        }
    }

    // Get all scenarios (admin or debug)
    static async getAll(req, res, next) {
        try {
            const scenarios = await ScenarioModel.getAll();
            res.status(200).json({ scenarios });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = ScenarioController;
