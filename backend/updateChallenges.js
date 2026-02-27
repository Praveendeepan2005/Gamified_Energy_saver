const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database.sqlite');

db.serialize(() => {
    // Add category column
    db.run('ALTER TABLE challenges ADD COLUMN category TEXT DEFAULT "threshold"', (err) => {
        if (err && !err.message.includes('duplicate column name')) {
            console.error('Error adding column:', err.message);
        } else {
            console.log('✅ Challenge categories enabled.');
        }
    });

    // Clear old challenges and add the 5 new ones
    db.run('DELETE FROM challenges');
    db.run("DELETE FROM sqlite_sequence WHERE name='challenges'");

    const challenges = [
        {
            title: 'Daily Energy Saver',
            description: 'Keep your usage 15 kWh or less today.',
            category: 'threshold',
            target_units: 15.0,
            reward_points: 50
        },
        {
            title: 'Beat Yesterday',
            description: 'Use less energy than you did yesterday.',
            category: 'improvement',
            target_units: 0,
            reward_points: 75
        },
        {
            title: '10% Reduction Hero',
            description: 'Reduce your usage by at least 10% compared to yesterday.',
            category: 'percentage',
            target_units: 10,
            reward_points: 100
        },
        {
            title: '3-Day Green Streak',
            description: 'Maintain an energy-saving streak for 3 days.',
            category: 'streak',
            target_units: 3,
            reward_points: 150
        },
        {
            title: 'Top Saver of the Week',
            description: 'Rank in the top 3 of the weekly leaderboard.',
            category: 'rank',
            target_units: 3,
            reward_points: 200
        }
    ];

    const stmt = db.prepare('INSERT INTO challenges (title, description, category, target_units, reward_points, start_date, end_date) VALUES (?, ?, ?, ?, ?, ?, ?)');
    const start = '2024-01-01';
    const end = '2026-12-31';

    challenges.forEach(c => {
        stmt.run(c.title, c.description, c.category, c.target_units, c.reward_points, start, end);
    });
    stmt.finalize();

    console.log('✅ Five core challenges initialized!');
});
