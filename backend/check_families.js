const db = require('./config/database');

db.all("SELECT id, family_name, email FROM families", [], (err, rows) => {
    if (err) {
        console.error(err);
    } else {
        console.log("Families in DB:", rows);
    }
    db.close();
});
