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
        function (err) {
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
  static getActive(familyId = null) {
    return new Promise((resolve, reject) => {
      const today = new Date().toISOString().split('T')[0];

      let query;
      let params;

      if (familyId) {
        // RESET LOGIC: The LEFT JOIN specifically enforces that a challenge is only considered 
        // "completed" (is_completed = 1) if the 'completed_at' timestamp date exactly matches 'today'.
        // If it's a new day, date(cc.completed_at) will not match date('now'), meaning it automatically 
        // resets to incomplete (0) without needing complex cron jobs or row deletions.
        query = `SELECT c.*, 
                 CASE WHEN cc.family_id IS NOT NULL THEN 1 ELSE 0 END as is_completed
                 FROM challenges c
                 LEFT JOIN challenge_completions cc 
                 ON c.id = cc.challenge_id AND cc.family_id = ? AND date(cc.completed_at) = date('now', 'localtime')
                 WHERE c.is_active = 1 
                 AND c.start_date <= ? 
                 AND c.end_date >= ? 
                 ORDER BY c.end_date ASC`;
        params = [familyId, today, today];
      } else {
        query = `SELECT c.*, 0 as is_completed FROM challenges c 
                 WHERE c.is_active = 1 
                 AND c.start_date <= ? 
                 AND c.end_date >= ? 
                 ORDER BY c.end_date ASC`;
        params = [today, today];
      }

      db.all(
        query,
        params,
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

  // Check if family completed a challenge specifically today.
  // By enforcing date(completed_at) = date('now'), we ensure yesterday's completion statuses
  // become invalid today. This creates the 'per calendar day' tracking.
  static checkCompletion(challengeId, familyId) {
    return new Promise((resolve, reject) => {
      db.get(
        `SELECT * FROM challenge_completions 
         WHERE challenge_id = ? AND family_id = ? AND date(completed_at) = date('now', 'localtime')`,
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

  // Mark challenge as completed for today.
  // Instead of INSERT OR IGNORE, we use INSERT ... ON CONFLICT DO UPDATE.
  // Because UNIQUE is set on (challenge_id, family_id), if they complete the challenge AGAIN on a new day,
  // we just overwrite the completed_at timestamp to TODAY. This safely supports repeated daily completion
  // without creating duplicate rows or permanently locking out the challenge.
  static markCompleted(challengeId, familyId) {
    return new Promise((resolve, reject) => {
      db.run(
        `INSERT INTO challenge_completions (challenge_id, family_id, completed_at) 
         VALUES (?, ?, datetime('now', 'localtime'))
         ON CONFLICT(challenge_id, family_id) 
         DO UPDATE SET completed_at = datetime('now', 'localtime')`,
        [challengeId, familyId],
        function (err) {
          if (err) {
            reject(err);
          } else {
            resolve({ challenge_id: challengeId, family_id: familyId });
          }
        }
      );
    });
  }
  /**
   * getActivityHeatmap
   *
   * Returns one row per calendar day within the requested range.
   * Each row carries:
   *   date         — YYYY-MM-DD
   *   completions  — how many distinct challenges this family completed that day
   *   energy_logged — 1 if an energy log exists for that day, 0 otherwise
   *
   * Status mapping (resolved on the frontend):
   *   completions > 0            → completed
   *   energy_logged = 1          → logged (active, no challenge completed)
   *   both 0                     → no activity
   *
   * We use a UNION to merge both tables so days with only energy logs still appear.
   */
  static getActivityHeatmap(familyId, days = 365) {
    return new Promise((resolve, reject) => {
      const db = require('../config/database');
      db.all(
        `SELECT
           d.day                                         AS date,
           COALESCE(cc.completions, 0)                   AS completions,
           CASE WHEN el.id IS NOT NULL THEN 1 ELSE 0 END AS energy_logged
         FROM (
           /* Generate a row for every day in the requested window */
           WITH RECURSIVE dates(day) AS (
             SELECT date('now', 'localtime', '-' || (? - 1) || ' days')
             UNION ALL
             SELECT date(day, '+1 day')
             FROM dates
             WHERE day < date('now', 'localtime')
           )
           SELECT day FROM dates
         ) d
         /* Count completions per day for this family */
         LEFT JOIN (
           SELECT date(completed_at, 'localtime') AS day,
                  COUNT(*)                         AS completions
           FROM   challenge_completions
           WHERE  family_id = ?
           GROUP BY date(completed_at, 'localtime')
         ) cc ON cc.day = d.day
         /* Check if any energy log exists for this day */
         LEFT JOIN energy_logs el
           ON el.family_id = ? AND el.date = d.day
         ORDER BY d.day ASC`,
        [days, familyId, familyId],
        (err, rows) => {
          if (err) reject(err);
          else resolve(rows);
        }
      );
    });
  }

  // Get challenge completion stats for a family
  static getStats(familyId) {
    return new Promise((resolve, reject) => {
      const db = require('../config/database');
      db.get(
        `SELECT COUNT(*) as total_completions, 
                COUNT(DISTINCT challenge_id) as unique_challenges 
         FROM challenge_completions 
         WHERE family_id = ?`,
        [familyId],
        (err, row) => {
          if (err) {
            reject(err);
          } else {
            resolve(row || { total_completions: 0, unique_challenges: 0 });
          }
        }
      );
    });
  }
}

module.exports = ChallengeModel;
