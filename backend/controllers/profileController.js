const FamilyModel = require('../models/FamilyModel');
const StreakModel = require('../models/StreakModel');
const AchievementModel = require('../models/AchievementModel');
const ChallengeModel = require('../models/ChallengeModel');
const EnergyLogModel = require('../models/EnergyLogModel');

class ProfileController {
    static async getProfileSummary(req, res, next) {
        try {
            const familyId = req.family.id;

            // 1. Basic Family Info & Joined Date
            const family = await FamilyModel.findById(familyId);
            if (!family) {
                return res.status(404).json({ error: 'Family not found' });
            }

            // 2. Streak Info
            const streak = await StreakModel.get(familyId) || { current_streak: 0, longest_streak: 0 };

            // 3. Challenge Stats
            const challengeStats = await ChallengeModel.getStats(familyId);

            // 4. Achievement Counts
            const achievements = await AchievementModel.getByFamily(familyId);

            // 5. Total Energy Logged
            const totalEnergy = await EnergyLogModel.getHistory(familyId, 1000); // effectively "all"

            // 6. Leaderboard Position
            const allFamilies = await FamilyModel.getTopFamilies(1000);
            const position = allFamilies.findIndex(f => f.id === familyId) + 1;

            res.status(200).json({
                profile: {
                    family_name: family.family_name,
                    email: family.email,
                    members: family.members,
                    joined_at: family.created_at,
                    total_score: family.total_score,
                    level: family.level,
                    leaderboard_position: position > 0 ? position : 'Unranked'
                },
                stats: {
                    current_streak: streak.current_streak,
                    longest_streak: streak.longest_streak,
                    total_challenges: challengeStats.total_completions,
                    unique_challenges: challengeStats.unique_challenges,
                    total_achievements: achievements.length,
                    total_logs: totalEnergy.length
                }
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = ProfileController;
