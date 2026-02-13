const db = require('../config/database');

class ChallengeModel {
  // Create a new challenge
  static create(challengeData) {
    return new Promise((resolve, reject) => {
      const { title, description, target_units, reward_points, start_date, end_date } = challengeData;
      
      db.run(
        `INSERT INTO challenges (title, description, target_units, reward_points, start_date, end_date) 
         VALUES (?, ?, ?, ?, ?, ?)`,
        [title, description, target_units, reward_points, start_date, end_date],
        function(err) {
          if (err) {
            reject(err);
          } else {
            resolve({ id: this.lastID, ...challengeData });
          }
        }
      );
    });
  }

  // Get active challenges
  static getActive() {
    return new Promise((resolve, reject) => {
      const today = new Date().toISOString().split('T')[0];
      
      db.all(
        `SELECT * FROM challenges 
         WHERE is_active = 1 
         AND start_date <= ? 
         AND end_date >= ? 
         ORDER BY end_date ASC`,
        [today, today],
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

  // Get all challenges
  static getAll() {
    return new Promise((resolve, reject) => {
      db.all(
        `SELECT * FROM challenges ORDER BY created_at DESC`,
        [],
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

  // Check if family completed a challenge
  static checkCompletion(challengeId, familyId) {
    return new Promise((resolve, reject) => {
      db.get(
        `SELECT * FROM challenge_completions 
         WHERE challenge_id = ? AND family_id = ?`,
        [challengeId, familyId],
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

  // Mark challenge as completed
  static markCompleted(challengeId, familyId) {
    return new Promise((resolve, reject) => {
      db.run(
        `INSERT OR IGNORE INTO challenge_completions (challenge_id, family_id) 
         VALUES (?, ?)`,
        [challengeId, familyId],
        function(err) {
          if (err) {
            reject(err);
          } else {
            resolve({ challenge_id: challengeId, family_id: familyId });
          }
        }
      );
    });
  }
}

module.exports = ChallengeModel;
