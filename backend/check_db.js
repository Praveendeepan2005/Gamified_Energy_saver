const db = require('./config/database');

db.all("PRAGMA table_info(families)", [], (err, rows) => {
    if (err) {
        console.error(err);
    } else {
        console.log("Families table info:", rows);
    }
    db.close();
});
