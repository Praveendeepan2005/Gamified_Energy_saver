const CompetitionModel = require('../models/CompetitionModel');

class CompetitionController {
  // Create a new competition
  static async create(req, res, next) {
    try {
      const { competition_name, description, start_date, end_date } = req.body;

      // Validate input
      if (!competition_name || !start_date || !end_date) {
        return res.status(400).json({ error: 'Competition name, start_date, and end_date are required' });
      }

      const competition = await CompetitionModel.create({
        competition_name,
        description: description || '',
        start_date,
        end_date
      });

      res.status(201).json({
        message: 'Competition created successfully',
        competition
      });
    } catch (error) {
      next(error);
    }
  }

  // Get active competitions
  static async getActive(req, res, next) {
    try {
      const competitions = await CompetitionModel.getActive();

      res.status(200).json({
        count: competitions.length,
        competitions
      });
    } catch (error) {
      next(error);
    }
  }

  // Join a competition
  static async join(req, res, next) {
    try {
      const { competition_id } = req.body;
      const familyId = req.family.id;

      if (!competition_id) {
        return res.status(400).json({ error: 'Competition ID is required' });
      }

      const result = await CompetitionModel.join(competition_id, familyId);

      res.status(200).json({
        message: 'Successfully joined competition',
        entry: result
      });
    } catch (error) {
      next(error);
    }
  }

  // Get competition leaderboard
  static async getLeaderboard(req, res, next) {
    try {
      const { competition_id } = req.params;

      if (!competition_id) {
        return res.status(400).json({ error: 'Competition ID is required' });
      }

      const leaderboard = await CompetitionModel.getLeaderboard(competition_id);

      // Add ranks
      const rankedLeaderboard = leaderboard.map((entry, index) => ({
        rank: index + 1,
        ...entry
      }));

      res.status(200).json({
        competition_id: parseInt(competition_id),
        count: rankedLeaderboard.length,
        leaderboard: rankedLeaderboard
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = CompetitionController;
