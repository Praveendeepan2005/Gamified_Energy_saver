const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database.sqlite');

// Recalculate streak from actual log data for family_id = 1
db.all(
    `SELECT * FROM energy_logs WHERE family_id = 1 ORDER BY date ASC`,
    [],
    (err, logs) => {
        if (err) { console.error(err); db.close(); return; }

        let currentStreak = 0;
        let longestStreak = 0;
        let lastDate = null;

        for (const log of logs) {
            if (log.calculated_score > 0) {
                // Energy was saved (positive score means improvement or first entry)
                if (lastDate) {
                    const [cy, cm, cd] = log.date.split('-').map(Number);
                    const [ly, lm, ld] = lastDate.split('-').map(Number);
                    const curr = new Date(cy, cm - 1, cd);
                    const last = new Date(ly, lm - 1, ld);
                    const diffDays = Math.round((curr - last) / (1000 * 60 * 60 * 24));
                    if (diffDays === 1) {
                        currentStreak += 1;
                    } else {
                        currentStreak = 1;
                    }
                } else {
                    currentStreak = 1;
                }
                if (currentStreak > longestStreak) longestStreak = currentStreak;
                lastDate = log.date;
            } else if (log.calculated_score < 0) {
                // Energy increased — reset streak but track date
                currentStreak = 0;
                lastDate = log.date;
            }
            // Score = 0: first time or no change
        }

        console.log(`Calculated: current_streak=${currentStreak}, longest_streak=${longestStreak}, last_entry_date=${lastDate}`);

        db.run(
            `UPDATE streaks SET current_streak = ?, longest_streak = ?, last_entry_date = ?, updated_at = CURRENT_TIMESTAMP WHERE family_id = 1`,
            [currentStreak, longestStreak, lastDate],
            (err2) => {
                if (err2) console.error('Update error:', err2.message);
                else console.log('✅ Streak recalculated and fixed!');
                db.close();
            }
        );
    }
);
