const db = require('../config/database');

class ScenarioModel {
    // Get all active scenarios
    static getAll() {
        return new Promise((resolve, reject) => {
            db.all(`SELECT * FROM energy_scenarios ORDER BY created_at DESC`, [], (err, rows) => {
                if (err) reject(err);
                else resolve(rows);
            });
        });
    }

    // Get next available scenario for a family
    static getNextForFamily(familyId) {
        return new Promise((resolve, reject) => {
            db.get(`
        SELECT * FROM energy_scenarios 
        WHERE id NOT IN (SELECT scenario_id FROM family_scenario_responses WHERE family_id = ?)
        ORDER BY RANDOM() LIMIT 1
      `, [familyId], (err, row) => {
                if (err) reject(err);
                else resolve(row);
            });
        });
    }

    // Submit response
    static submitResponse(familyId, scenarioId, isCorrect) {
        return new Promise((resolve, reject) => {
            db.run(`
        INSERT INTO family_scenario_responses (family_id, scenario_id, is_correct)
        VALUES (?, ?, ?)
      `, [familyId, scenarioId, isCorrect ? 1 : 0], function (err) {
                if (err) reject(err);
                else resolve(this.lastID);
            });
        });
    }

    // Find scenario by ID
    static findById(id) {
        return new Promise((resolve, reject) => {
            db.get(`SELECT * FROM energy_scenarios WHERE id = ?`, [id], (err, row) => {
                if (err) reject(err);
                else resolve(row);
            });
        });
    }

    // Seed initial scenarios
    static seed(scenarios) {
        return new Promise((resolve, reject) => {
            const placeholders = scenarios.map(() => '(?, ?, ?, ?, ?, ?)').join(',');
            const values = scenarios.flatMap(s => [
                s.scenario_text,
                s.option_a,
                s.option_b,
                s.correct_option,
                s.educational_feedback,
                s.points_reward
            ]);

            db.run(`
        INSERT INTO energy_scenarios 
        (scenario_text, option_a, option_b, correct_option, educational_feedback, points_reward) 
        VALUES ${placeholders}
      `, values, (err) => {
                if (err) reject(err);
                else resolve();
            });
        });
    }

    // Get completion stats
    static getCompletionStats(familyId) {
        return new Promise((resolve, reject) => {
            db.get(`
                SELECT 
                    (SELECT COUNT(*) FROM energy_scenarios) as total,
                    (SELECT COUNT(*) FROM family_scenario_responses WHERE family_id = ?) as completed
            `, [familyId], (err, row) => {
                if (err) reject(err);
                else {
                    const percentage = row.total > 0 ? Math.round((row.completed / row.total) * 100) : 0;
                    resolve({ total: row.total, completed: row.completed, percentage });
                }
            });
        });
    }
}

module.exports = ScenarioModel;
