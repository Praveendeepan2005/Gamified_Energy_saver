const db = require('../config/database');

class StreakModel {
  // Initialize streak for a new family
  static initialize(familyId) {
    return new Promise((resolve, reject) => {
      db.run(
        `INSERT OR IGNORE INTO streaks (family_id, current_streak, longest_streak) 
         VALUES (?, 0, 0)`,
        [familyId],
        function (err) {
          if (err) {
            reject(err);
          } else {
            resolve({ family_id: familyId });
          }
        }
      );
    });
  }

  // Get streak for a family
  static get(familyId) {
    return new Promise((resolve, reject) => {
      db.get(
        `SELECT * FROM streaks WHERE family_id = ?`,
        [familyId],
        (err, row) => {
          if (err) {
            reject(err);
          } else {
            resolve(row);
          }
        }
      );
    });
  }

  // Update streak
  static update(familyId, currentStreak, longestStreak, lastEntryDate) {
    return new Promise((resolve, reject) => {
      db.run(
        `UPDATE streaks 
         SET current_streak = ?, longest_streak = ?, last_entry_date = ?, updated_at = CURRENT_TIMESTAMP 
         WHERE family_id = ?`,
        [currentStreak, longestStreak, lastEntryDate, familyId],
        function (err) {
          if (err) {
            reject(err);
          } else {
            resolve({
              family_id: familyId,
              current_streak: currentStreak,
              longest_streak: longestStreak
            });
          }
        }
      );
    });
  }

  // Reset current streak and update last_entry_date so next save measures the gap correctly
  static resetCurrent(familyId, date = null) {
    return new Promise((resolve, reject) => {
      const query = date
        ? `UPDATE streaks SET current_streak = 0, last_entry_date = ?, updated_at = CURRENT_TIMESTAMP WHERE family_id = ?`
        : `UPDATE streaks SET current_streak = 0, updated_at = CURRENT_TIMESTAMP WHERE family_id = ?`;
      const params = date ? [date, familyId] : [familyId];

      db.run(query, params, function (err) {
        if (err) {
          reject(err);
        } else {
          resolve({ family_id: familyId, current_streak: 0 });
        }
      });
    });
  }
}

module.exports = StreakModel;
