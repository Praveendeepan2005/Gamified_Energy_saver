const db = require('../config/database');

class EnergyLogModel {
  // Create energy log entry
  static create(logData) {
    return new Promise((resolve, reject) => {
      const { family_id, date, units_consumed, calculated_score, percentage_change } = logData;

      db.run(
        `INSERT INTO energy_logs (family_id, date, units_consumed, calculated_score, percentage_change) 
         VALUES (?, ?, ?, ?, ?)`,
        [family_id, date, units_consumed, calculated_score, percentage_change],
        function (err) {
          if (err) {
            if (err.message.includes('UNIQUE constraint failed')) {
              reject(new Error('You have already logged energy for this date'));
            } else {
              reject(err);
            }
          } else {
            resolve({
              id: this.lastID,
              family_id,
              date,
              units_consumed,
              calculated_score,
              percentage_change
            });
          }
        }
      );
    });
  }

  // Get previous energy log (most recent before current date)
  static getPreviousLog(familyId, currentDate) {
    return new Promise((resolve, reject) => {
      db.get(
        `SELECT * FROM energy_logs 
         WHERE family_id = ? AND date < ? 
         ORDER BY date DESC 
         LIMIT 1`,
        [familyId, currentDate],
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

  // Get energy history for a family
  static getHistory(familyId, limit = 30) {
    return new Promise((resolve, reject) => {
      db.all(
        `SELECT * FROM energy_logs 
         WHERE family_id = ? 
         ORDER BY date DESC 
         LIMIT ?`,
        [familyId, limit],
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

  // Get logs for a specific date range
  static getLogsByDateRange(familyId, startDate, endDate) {
    return new Promise((resolve, reject) => {
      db.all(
        `SELECT * FROM energy_logs 
         WHERE family_id = ? AND date BETWEEN ? AND ? 
         ORDER BY date ASC`,
        [familyId, startDate, endDate],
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

  // Get log for specific date
  static getLogByDate(familyId, date) {
    return new Promise((resolve, reject) => {
      db.get(
        `SELECT * FROM energy_logs 
         WHERE family_id = ? AND date = ?`,
        [familyId, date],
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

  // Get weekly statistics
  static getWeeklyStats(familyId) {
    return new Promise((resolve, reject) => {
      db.get(
        `SELECT 
          COUNT(*) as entries,
          SUM(units_consumed) as total_units,
          AVG(units_consumed) as avg_units,
          SUM(calculated_score) as total_score
         FROM energy_logs 
         WHERE family_id = ? 
         AND date >= date('now', '-7 days')`,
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
}

module.exports = EnergyLogModel;
