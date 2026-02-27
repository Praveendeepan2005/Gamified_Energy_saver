const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database.sqlite');

const challenges = [
    {
        title: 'Eco Beginner',
        description: 'Keep your daily energy usage below 15 kWh.',
        target_units: 15.0,
        reward_points: 50,
        start_date: '2024-01-01',
        end_date: '2026-12-31'
    },
    {
        title: 'Energy Ninja',
        description: 'Keep your daily energy usage below 10 kWh.',
        target_units: 10.0,
        reward_points: 100,
        start_date: '2024-01-01',
        end_date: '2026-12-31'
    },
    {
        title: 'Climate Hero',
        description: 'Reduce usage significantly (under 5 kWh).',
        target_units: 5.0,
        reward_points: 250,
        start_date: '2024-01-01',
        end_date: '2026-12-31'
    }
];

db.serialize(() => {
    challenges.forEach(c => {
        db.run(
            `INSERT INTO challenges (title, description, target_units, reward_points, start_date, end_date) VALUES (?, ?, ?, ?, ?, ?)`,
            [c.title, c.description, c.target_units, c.reward_points, c.start_date, c.end_date]
        );
    });
    console.log('✅ System challenges initialized.');
    db.close();
});
