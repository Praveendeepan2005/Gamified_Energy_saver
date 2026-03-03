const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('D:/ThinkBay/Gamified/Gamified/backend/database.sqlite');

db.all("SELECT * FROM streaks", [], (err, streaks) => {
    if (err) throw err;
    console.log("=== STREAKS ===");
    streaks.forEach(s => console.log(JSON.stringify(s)));

    db.all("SELECT * FROM energy_logs ORDER BY date DESC LIMIT 10", [], (err, logs) => {
        if (err) throw err;
        console.log("=== RECENT LOGS ===");
        logs.forEach(l => console.log(JSON.stringify(l)));
        db.close();
    });
});
