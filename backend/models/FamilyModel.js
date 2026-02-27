const db = require('../config/database');

class FamilyModel {
  // Create a new family
  static create(familyData) {
    return new Promise((resolve, reject) => {
      const { family_name, email, password, members } = familyData;

      db.run(
        `INSERT INTO families (family_name, email, password, members) VALUES (?, ?, ?, ?)`,
        [family_name, email, password, members],
        function (err) {
          if (err) {
            reject(err);
          } else {
            resolve({ id: this.lastID, family_name, email, members });
          }
        }
      );
    });
  }

  // Find family by email
  static findByEmail(email) {
    return new Promise((resolve, reject) => {
      db.get(
        `SELECT * FROM families WHERE email = ?`,
        [email],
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

  // Find family by ID
  static findById(id) {
    return new Promise((resolve, reject) => {
      db.get(
        `SELECT id, family_name, email, members, total_score, level, created_at FROM families WHERE id = ?`,
        [id],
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

  // Update family score
  static updateScore(familyId, scoreToAdd) {
    return new Promise((resolve, reject) => {
      db.run(
        `UPDATE families SET total_score = total_score + ? WHERE id = ?`,
        [scoreToAdd, familyId],
        function (err) {
          if (err) {
            reject(err);
          } else {
            resolve({ changes: this.changes });
          }
        }
      );
    });
  }

  // Update family level
  static updateLevel(familyId, newLevel) {
    return new Promise((resolve, reject) => {
      db.run(
        `UPDATE families SET level = ? WHERE id = ?`,
        [newLevel, familyId],
        function (err) {
          if (err) {
            reject(err);
          } else {
            resolve({ changes: this.changes });
          }
        }
      );
    });
  }

  // Get top families for leaderboard
  static getTopFamilies(limit = 10) {
    return new Promise((resolve, reject) => {
      db.all(
        `SELECT id, family_name, total_score, level, members 
         FROM families 
         ORDER BY total_score DESC 
         LIMIT ?`,
        [limit],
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

  // Get leaderboard by timeframe (Overall, Weekly, Monthly)
  static getLeaderboardByTimeframe(timeframe = 'overall', limit = 10) {
    return new Promise((resolve, reject) => {
      let query = '';
      let days = 0;

      if (timeframe === 'weekly') {
        days = 7;
      } else if (timeframe === 'monthly') {
        days = 30;
      }

      if (days > 0) {
        query = `
          SELECT f.id, f.family_name, f.level, f.members,
                 COALESCE(SUM(CASE WHEN el.date >= date('now', '-' || ? || ' days') THEN el.calculated_score ELSE 0 END), 0) as total_score
          FROM families f
          LEFT JOIN energy_logs el ON f.id = el.family_id
          GROUP BY f.id
          ORDER BY total_score DESC
          LIMIT ?
        `;
        db.all(query, [days, limit], (err, rows) => {
          if (err) reject(err);
          else resolve(rows);
        });
      } else {
        // Overall
        query = `
          SELECT id, family_name, total_score, level, members 
          FROM families 
          ORDER BY total_score DESC 
          LIMIT ?
        `;
        db.all(query, [limit], (err, rows) => {
          if (err) reject(err);
          else resolve(rows);
        });
      }
    });
  }
  // Update family password
  static updatePassword(email, newPasswordHash) {
    return new Promise((resolve, reject) => {
      db.run(
        `UPDATE families SET password = ? WHERE email = ?`,
        [newPasswordHash, email],
        function (err) {
          if (err) {
            reject(err);
          } else {
            resolve({ changes: this.changes });
          }
        }
      );
    });
  }
}

module.exports = FamilyModel;
