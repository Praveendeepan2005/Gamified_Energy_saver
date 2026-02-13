const db = require('../config/database');

class CompetitionModel {
  // Create a new competition
  static create(competitionData) {
    return new Promise((resolve, reject) => {
      const { competition_name, description, start_date, end_date } = competitionData;
      
      db.run(
        `INSERT INTO competitions (competition_name, description, start_date, end_date) 
         VALUES (?, ?, ?, ?)`,
        [competition_name, description, start_date, end_date],
        function(err) {
          if (err) {
            reject(err);
          } else {
            resolve({ id: this.lastID, ...competitionData });
          }
        }
      );
    });
  }

  // Get active competitions
  static getActive() {
    return new Promise((resolve, reject) => {
      const today = new Date().toISOString().split('T')[0];
      
      db.all(
        `SELECT * FROM competitions 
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

  // Join a competition
  static join(competitionId, familyId) {
    return new Promise((resolve, reject) => {
      db.run(
        `INSERT OR IGNORE INTO competition_entries (competition_id, family_id) 
         VALUES (?, ?)`,
        [competitionId, familyId],
        function(err) {
          if (err) {
            reject(err);
          } else {
            resolve({ competition_id: competitionId, family_id: familyId });
          }
        }
      );
    });
  }

  // Get leaderboard for a competition
  static getLeaderboard(competitionId) {
    return new Promise((resolve, reject) => {
      db.all(
        `SELECT 
          ce.id,
          ce.competition_id,
          ce.family_id,
          ce.total_score,
          f.family_name,
          f.members
         FROM competition_entries ce
         JOIN families f ON ce.family_id = f.id
         WHERE ce.competition_id = ?
         ORDER BY ce.total_score DESC`,
        [competitionId],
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

  // Update competition entry score
  static updateScore(competitionId, familyId, scoreToAdd) {
    return new Promise((resolve, reject) => {
      db.run(
        `UPDATE competition_entries 
         SET total_score = total_score + ? 
         WHERE competition_id = ? AND family_id = ?`,
        [scoreToAdd, competitionId, familyId],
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
}

module.exports = CompetitionModel;
