const db = require('../config/database');

class FamilyModel {
  // Create a new family
  static create(familyData) {
    return new Promise((resolve, reject) => {
      const { family_name, email, password, members } = familyData;
      
      db.run(
        `INSERT INTO families (family_name, email, password, members) VALUES (?, ?, ?, ?)`,
        [family_name, email, password, members],
        function(err) {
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
        function(err) {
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
        function(err) {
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
}

module.exports = FamilyModel;
