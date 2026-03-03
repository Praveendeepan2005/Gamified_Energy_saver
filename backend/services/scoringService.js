const EnergyLogModel = require('../models/EnergyLogModel');
const FamilyModel = require('../models/FamilyModel');
const StreakModel = require('../models/StreakModel');
const AchievementModel = require('../models/AchievementModel');
const ChallengeModel = require('../models/ChallengeModel');
const { getChallengeMessage } = require('../utils/challengeMessages');

class ScoringService {
  /**
   * ENERGY SCORING ALGORITHM
   * 
   * Rules:
   * 1. If daily usage < previous day → +10 points
   * 2. If usage reduced by >10% → +20 bonus points
   * 3. If usage increased → -5 points
   * 4. Bonus streak reward after 7 consecutive saving days → +50 points
   * 5. Challenge completion → reward points from challenge
   */

  static async calculateScore(familyId, date, unitsConsumed) {
    let score = 0;
    let percentageChange = 0;
    let streakBonus = 0;
    let achievements = [];

    // Get previous day's log
    const previousLog = await EnergyLogModel.getPreviousLog(familyId, date);

    if (previousLog) {
      const previousUnits = previousLog.units_consumed;
      percentageChange = ((unitsConsumed - previousUnits) / previousUnits) * 100;

      // Scoring Logic
      if (unitsConsumed < previousUnits) {
        // Energy saved!
        score += 10; // Base reward for saving

        // Bonus for >10% reduction
        if (percentageChange <= -10) {
          score += 20;
        }

        // Update streak
        const streakResult = await this.updateStreak(familyId, date, true);

        // Bonus for 7-day streak
        if (streakResult.current_streak >= 7 && streakResult.current_streak % 7 === 0) {
          streakBonus = 50;
          score += streakBonus;

          achievements.push({
            name: `${streakResult.current_streak}-Day Streak`,
            description: `Maintained energy savings for ${streakResult.current_streak} consecutive days!`
          });
        }
      } else {
        // Energy increased
        score -= 5;

        // Reset streak only if significantly higher
        if (percentageChange > 5) {
          await this.updateStreak(familyId, date, false);
        }
      }
    } else {
      // First entry - give a welcome bonus
      score = 5;
      await this.updateStreak(familyId, date, true);
    }

    // Check for challenge completions
    const currentStreak = await StreakModel.get(familyId);
    const challengeRewards = await this.checkChallenges(
      familyId,
      unitsConsumed,
      previousLog ? previousLog.units_consumed : null,
      percentageChange,
      currentStreak ? currentStreak.current_streak : 0
    );
    score += challengeRewards.totalRewards;
    achievements.push(...challengeRewards.achievements);

    // Update family total score
    await FamilyModel.updateScore(familyId, score);

    // Check and update level
    await this.updateLevel(familyId);

    // Award achievements
    for (const achievement of achievements) {
      const hasAchievement = await AchievementModel.hasAchievement(familyId, achievement.name);
      if (!hasAchievement) {
        await AchievementModel.award(familyId, achievement.name, achievement.description);
      }
    }

    return {
      score,
      percentageChange: percentageChange.toFixed(2),
      streakBonus,
      achievements,
      totalRewards: challengeRewards.totalRewards
    };
  }

  // Update streak logic
  static async updateStreak(familyId, currentDate, savedEnergy) {
    let streak = await StreakModel.get(familyId);

    if (!streak) {
      await StreakModel.initialize(familyId);
      streak = await StreakModel.get(familyId);
    }

    const lastDate = streak.last_entry_date;

    if (savedEnergy) {
      if (lastDate) {
        // Use calendar-day diff by parsing date parts directly (avoids UTC/local timezone issues)
        const [cy, cm, cd] = currentDate.split('-').map(Number);
        const [ly, lm, ld] = lastDate.split('-').map(Number);
        const current = new Date(cy, cm - 1, cd);
        const last = new Date(ly, lm - 1, ld);
        const diffDays = Math.round((current - last) / (1000 * 60 * 60 * 24));

        if (diffDays === 1) {
          // Consecutive day — increment streak
          streak.current_streak += 1;
        } else if (diffDays > 1) {
          // Gap — restart streak
          streak.current_streak = 1;
        }
        // Same day: no change
      } else {
        // First entry ever
        streak.current_streak = 1;
      }

      // Update longest streak
      if (streak.current_streak > streak.longest_streak) {
        streak.longest_streak = streak.current_streak;
      }

      await StreakModel.update(
        familyId,
        streak.current_streak,
        streak.longest_streak,
        currentDate
      );
    } else {
      // Reset current streak but keep last_entry_date updated so next save
      // can correctly measure the gap from today
      await StreakModel.resetCurrent(familyId, currentDate);
      streak.current_streak = 0;
    }

    return streak;
  }

  // Check challenge completions
  static async checkChallenges(familyId, unitsConsumed, previousUnits, percentageChange, currentStreak) {
    const activeChallenges = await ChallengeModel.getActive();
    let totalRewards = 0;
    const achievements = [];

    for (const challenge of activeChallenges) {
      // Check if already completed
      const alreadyCompleted = await ChallengeModel.checkCompletion(challenge.id, familyId);
      if (alreadyCompleted) continue;

      let isCompleted = false;

      switch (challenge.category) {
        case 'threshold':
          isCompleted = unitsConsumed <= challenge.target_units;
          break;
        case 'improvement':
          // Must ensure there IS a previous log to compare against legitimately
          isCompleted = previousUnits !== null && unitsConsumed < previousUnits;
          break;
        case 'percentage':
          isCompleted = percentageChange <= -(challenge.target_units);
          break;
        case 'streak':
          isCompleted = currentStreak >= challenge.target_units;
          break;
        case 'rank':
          // For rank challenge, we check if user is in top X of weekly leaderboard
          const topFamilies = await FamilyModel.getLeaderboardByTimeframe('weekly', challenge.target_units);
          isCompleted = topFamilies.some(f => f.id === familyId);
          break;
        default:
          isCompleted = unitsConsumed <= challenge.target_units;
      }

      if (isCompleted) {
        // Challenge completed — look up a category-specific professional message.
        const motivationalMessage = getChallengeMessage(challenge.category);

        await ChallengeModel.markCompleted(challenge.id, familyId);
        totalRewards += challenge.reward_points;

        achievements.push({
          name: challenge.title,
          description: motivationalMessage,
          category: challenge.category,
          rewardPoints: challenge.reward_points,
          isChallenge: true
        });
      }
    }

    return { totalRewards, achievements };
  }

  // Level system based on total score
  static async updateLevel(familyId) {
    const family = await FamilyModel.findById(familyId);
    const totalScore = family.total_score;

    // Level thresholds
    let newLevel = 1;
    if (totalScore >= 1000) newLevel = 10;
    else if (totalScore >= 800) newLevel = 9;
    else if (totalScore >= 600) newLevel = 8;
    else if (totalScore >= 450) newLevel = 7;
    else if (totalScore >= 350) newLevel = 6;
    else if (totalScore >= 250) newLevel = 5;
    else if (totalScore >= 150) newLevel = 4;
    else if (totalScore >= 80) newLevel = 3;
    else if (totalScore >= 30) newLevel = 2;

    if (newLevel > family.level) {
      await FamilyModel.updateLevel(familyId, newLevel);
      return { leveledUp: true, newLevel };
    }

    return { leveledUp: false, newLevel: family.level };
  }

  // Get motivational message
  static getMotivationalMessage(score, percentageChange) {
    if (score >= 30) {
      return "🌟 Incredible! You're an energy-saving champion!";
    } else if (score >= 20) {
      return "💚 Excellent work! Your planet thanks you!";
    } else if (score >= 10) {
      return "👏 Great job! Keep up the good work!";
    } else if (score > 0) {
      return "✨ Nice! Every bit counts!";
    } else if (score === 0) {
      return "📊 Good tracking! Try to reduce usage tomorrow!";
    } else {
      return "💡 Usage increased. Let's aim to save energy tomorrow!";
    }
  }
}

module.exports = ScoringService;
