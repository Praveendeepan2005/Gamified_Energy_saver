const EnergyLogModel = require('../models/EnergyLogModel');
const ScoringService = require('../services/scoringService');

class EnergyController {
  // Log energy usage
  static async logEnergy(req, res, next) {
    try {
      const { date, units_consumed } = req.body;
      const familyId = req.family.id;

      // Validate input
      if (!date || !units_consumed) {
        return res.status(400).json({ error: 'Date and units_consumed are required' });
      }

      if (isNaN(units_consumed) || units_consumed < 0) {
        return res.status(400).json({ error: 'Units consumed must be a positive number' });
      }

      // Calculate score
      const scoringResult = await ScoringService.calculateScore(
        familyId,
        date,
        parseFloat(units_consumed)
      );

      // Create energy log
      const log = await EnergyLogModel.create({
        family_id: familyId,
        date,
        units_consumed: parseFloat(units_consumed),
        calculated_score: scoringResult.score,
        percentage_change: parseFloat(scoringResult.percentageChange)
      });

      // Get motivational message
      const message = ScoringService.getMotivationalMessage(
        scoringResult.score,
        scoringResult.percentageChange
      );

      res.status(201).json({
        message: 'Energy logged successfully',
        log,
        scoring: scoringResult,
        motivationalMessage: message
      });
    } catch (error) {
      if (error.message.includes('already logged')) {
        return res.status(409).json({ error: error.message });
      }
      next(error);
    }
  }

  // Get energy history
  static async getHistory(req, res, next) {
    try {
      const familyId = req.family.id;
      const limit = parseInt(req.query.limit) || 30;

      const history = await EnergyLogModel.getHistory(familyId, limit);

      res.status(200).json({
        count: history.length,
        history
      });
    } catch (error) {
      next(error);
    }
  }

  // Get weekly statistics
  static async getWeeklyStats(req, res, next) {
    try {
      const familyId = req.family.id;

      const stats = await EnergyLogModel.getWeeklyStats(familyId);

      res.status(200).json({ stats });
    } catch (error) {
      next(error);
    }
  }

  // Get energy logs by date range
  static async getByDateRange(req, res, next) {
    try {
      const familyId = req.family.id;
      const { start_date, end_date } = req.query;

      if (!start_date || !end_date) {
        return res.status(400).json({ error: 'start_date and end_date are required' });
      }

      const logs = await EnergyLogModel.getLogsByDateRange(familyId, start_date, end_date);

      res.status(200).json({
        count: logs.length,
        logs
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = EnergyController;
