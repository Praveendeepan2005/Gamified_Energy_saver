const FamilyModel = require('../models/FamilyModel');
const StreakModel = require('../models/StreakModel');
const AchievementModel = require('../models/AchievementModel');
const EnergyLogModel = require('../models/EnergyLogModel');
const ScenarioModel = require('../models/ScenarioModel');

class DashboardController {
  // Get leaderboard
  static async getLeaderboard(req, res, next) {
    try {
      const limit = parseInt(req.query.limit) || 10;
      const timeframe = req.query.timeframe || 'overall';
      const families = await FamilyModel.getLeaderboardByTimeframe(timeframe, limit);

      // Add rank to each family
      const leaderboard = families.map((family, index) => ({
        rank: index + 1,
        ...family,
        total_score: family.total_score || 0
      }));

      res.status(200).json({ leaderboard });
    } catch (error) {
      next(error);
    }
  }

  // Get family streak
  static async getStreak(req, res, next) {
    try {
      const familyId = req.family.id;
      let streak = await StreakModel.get(familyId);

      if (!streak) {
        // Initialize if doesn't exist
        await StreakModel.initialize(familyId);
        streak = await StreakModel.get(familyId);
      }

      res.status(200).json({ streak });
    } catch (error) {
      next(error);
    }
  }

  // Get family achievements
  static async getAchievements(req, res, next) {
    try {
      const familyId = req.family.id;
      const achievements = await AchievementModel.getByFamily(familyId);

      res.status(200).json({
        count: achievements.length,
        achievements
      });
    } catch (error) {
      next(error);
    }
  }

  // Get dashboard summary
  static async getDashboardSummary(req, res, next) {
    try {
      const familyId = req.family.id;

      // Get family info
      const family = await FamilyModel.findById(familyId);
      if (!family) {
        return res.status(404).json({ error: 'Family not found' });
      }

      // Get streak
      let streak = await StreakModel.get(familyId);
      if (!streak) {
        await StreakModel.initialize(familyId);
        streak = await StreakModel.get(familyId);
      }

      // Get recent achievements
      const achievements = await AchievementModel.getByFamily(familyId);
      const recentAchievements = achievements.slice(0, 5);

      // Get weekly stats
      const weeklyStats = await EnergyLogModel.getWeeklyStats(familyId);

      // Get recent logs
      const recentLogs = await EnergyLogModel.getHistory(familyId, 7);

      // Get leaderboard position
      const allFamilies = await FamilyModel.getTopFamilies(100);
      const position = allFamilies.findIndex(f => f.id === familyId) + 1;

      // Get scenario mastery
      const scenarioStats = await ScenarioModel.getCompletionStats(familyId);

      res.status(200).json({
        family: {
          id: family.id,
          family_name: family.family_name,
          total_score: family.total_score,
          level: family.level,
          members: family.members,
          leaderboard_position: position > 0 ? position : 'Unranked'
        },
        streak,
        recentAchievements,
        weeklyStats,
        recentLogs,
        scenarioStats
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = DashboardController;
