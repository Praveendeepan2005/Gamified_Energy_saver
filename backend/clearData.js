const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database.sqlite');

db.serialize(() => {
    const tables = [
        'energy_logs',
        'achievements',
        'challenge_completions',
        'competition_entries',
        'competitions',
        'streaks',
        'challenges',
        'families',
    ];

    tables.forEach((table) => db.run(`DELETE FROM ${table}`));

    // Reset auto-increment counters
    const seqTables = ['families', 'energy_logs', 'challenges', 'streaks', 'achievements', 'competitions', 'competition_entries', 'challenge_completions'];
    seqTables.forEach((table) => {
        db.run(`DELETE FROM sqlite_sequence WHERE name='${table}'`);
    });

    db.run('SELECT 1', (err) => {
        if (err) {
            console.error('Error:', err.message);
        } else {
            console.log('✅ All data wiped. Database is fresh and ready for real users!');
        }
        db.close();
    });
});
