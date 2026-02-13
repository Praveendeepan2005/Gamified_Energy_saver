const db = require('../config/database');

class AchievementModel {
  // Award an achievement
  static award(familyId, badgeName, badgeDescription) {
    return new Promise((resolve, reject) => {
      db.run(
        `INSERT INTO achievements (family_id, badge_name, badge_description) 
         VALUES (?, ?, ?)`,
        [familyId, badgeName, badgeDescription],
        function(err) {
          if (err) {
            reject(err);
          } else {
            resolve({ 
              id: this.lastID, 
              family_id: familyId, 
              badge_name: badgeName,
              badge_description: badgeDescription
            });
          }
        }
      );
    });
  }

  // Get family achievements
  static getByFamily(familyId) {
    return new Promise((resolve, reject) => {
      db.all(
        `SELECT * FROM achievements 
         WHERE family_id = ? 
         ORDER BY earned_at DESC`,
        [familyId],
        (err, rows) => {
          if (err) {
            reject(err);
          } else {
            resolve(rows);
          }
        }
      );
    });
  }

  // Check if family has specific achievement
  static hasAchievement(familyId, badgeName) {
    return new Promise((resolve, reject) => {
      db.get(
        `SELECT * FROM achievements 
         WHERE family_id = ? AND badge_name = ?`,
        [familyId, badgeName],
        (err, row) => {
          if (err) {
            reject(err);
          } else {
            resolve(!!row);
          }
        }
      );
    });
  }
}

module.exports = AchievementModel;
