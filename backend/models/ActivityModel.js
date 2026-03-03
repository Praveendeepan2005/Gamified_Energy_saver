const db = require('../config/database');

class ActivityModel {
    // Energy Predictions
    static createPrediction(familyId, targetDate, predictedTrend) {
        return new Promise((resolve, reject) => {
            db.run(
                `INSERT OR REPLACE INTO energy_predictions (family_id, target_date, predicted_trend) 
         VALUES (?, ?, ?)`,
                [familyId, targetDate, predictedTrend],
                function (err) {
                    if (err) reject(err);
                    else resolve({ id: this.lastID });
                }
            );
        });
    }

    static getPredictions(familyId) {
        return new Promise((resolve, reject) => {
            db.all(
                `SELECT * FROM energy_predictions WHERE family_id = ? ORDER BY target_date DESC`,
                [familyId],
                (err, rows) => {
                    if (err) reject(err);
                    else resolve(rows);
                }
            );
        });
    }

    // Streak Boosters
    static acceptStreakBooster(familyId, targetDate, pointsReward = 100) {
        return new Promise((resolve, reject) => {
            db.run(
                `INSERT OR REPLACE INTO streak_boosters (family_id, target_date, is_accepted, points_reward) 
         VALUES (?, ?, 1, ?)`,
                [familyId, targetDate, pointsReward],
                function (err) {
                    if (err) reject(err);
                    else resolve({ id: this.lastID });
                }
            );
        });
    }

    static getStreakBooster(familyId, targetDate) {
        return new Promise((resolve, reject) => {
            db.get(
                `SELECT * FROM streak_boosters WHERE family_id = ? AND target_date = ?`,
                [familyId, targetDate],
                (err, row) => {
                    if (err) reject(err);
                    else resolve(row);
                }
            );
        });
    }

    // Verification Logic (Called during score calculation, etc.)
    static verifyPredictionAccuracy(familyId, date, actualTrend) {
        return new Promise((resolve, reject) => {
            db.run(
                `UPDATE energy_predictions 
         SET actual_trend = ?, 
             is_accurate = (CASE WHEN predicted_trend = ? THEN 1 ELSE 0 END),
             points_earned = (CASE WHEN predicted_trend = ? THEN 50 ELSE 0 END)
         WHERE family_id = ? AND target_date = ?`,
                [actualTrend, actualTrend, actualTrend, familyId, date],
                function (err) {
                    if (err) reject(err);
                    else resolve(this.changes);
                }
            );
        });
    }
}

module.exports = ActivityModel;
