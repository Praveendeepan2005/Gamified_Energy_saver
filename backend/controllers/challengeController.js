const ChallengeModel = require('../models/ChallengeModel');

class ChallengeController {
  // Get active challenges
  static async getActive(req, res, next) {
    try {
      const familyId = req.family ? req.family.id : null;
      const challenges = await ChallengeModel.getActive(familyId);

      res.status(200).json({
        count: challenges.length,
        challenges
      });
    } catch (error) {
      next(error);
    }
  }

  // Get all challenges
  static async getAll(req, res, next) {
    try {
      const challenges = await ChallengeModel.getAll();

      res.status(200).json({
        count: challenges.length,
        challenges
      });
    } catch (error) {
      next(error);
    }
  }

  // Create a new challenge (could be admin only in production)
  static async create(req, res, next) {
    try {
      const { title, description, target_units, reward_points, start_date, end_date } = req.body;

      // Validate input
      if (!title || !description || !target_units || !reward_points || !start_date || !end_date) {
        return res.status(400).json({ error: 'All fields are required' });
      }

      const challenge = await ChallengeModel.create({
        title,
        description,
        target_units: parseFloat(target_units),
        reward_points: parseInt(reward_points),
        start_date,
        end_date
      });

      res.status(201).json({
        message: 'Challenge created successfully',
        challenge
      });
    } catch (error) {
      next(error);
    }
  }
  // Get activity heatmap data for current family
  static async getHeatmap(req, res, next) {
    try {
      const familyId = req.family.id;
      const days = parseInt(req.query.days) || 90;
      const data = await ChallengeModel.getActivityHeatmap(familyId, days);
      res.status(200).json({ days, data });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = ChallengeController;
