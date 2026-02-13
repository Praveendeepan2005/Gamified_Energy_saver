const db = require('./database');

const initDatabase = () => {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      // 1️⃣ Families Table
      db.run(`
        CREATE TABLE IF NOT EXISTS families (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          family_name TEXT NOT NULL,
          email TEXT UNIQUE NOT NULL,
          password TEXT NOT NULL,
          members INTEGER NOT NULL,
          total_score INTEGER DEFAULT 0,
          level INTEGER DEFAULT 1,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `, (err) => {
        if (err) {
          console.error('❌ Error creating families table:', err.message);
          reject(err);
        } else {
          console.log('✅ Families table created');
        }
      });

      // 2️⃣ Energy_Logs Table
      db.run(`
        CREATE TABLE IF NOT EXISTS energy_logs (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          family_id INTEGER NOT NULL,
          date DATE NOT NULL,
          units_consumed REAL NOT NULL,
          calculated_score INTEGER DEFAULT 0,
          percentage_change REAL,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (family_id) REFERENCES families(id) ON DELETE CASCADE,
          UNIQUE(family_id, date)
        )
      `, (err) => {
        if (err) {
          console.error('❌ Error creating energy_logs table:', err.message);
          reject(err);
        } else {
          console.log('✅ Energy_logs table created');
        }
      });

      // 3️⃣ Challenges Table
      db.run(`
        CREATE TABLE IF NOT EXISTS challenges (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          title TEXT NOT NULL,
          description TEXT NOT NULL,
          target_units REAL NOT NULL,
          reward_points INTEGER NOT NULL,
          start_date DATE NOT NULL,
          end_date DATE NOT NULL,
          is_active INTEGER DEFAULT 1,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `, (err) => {
        if (err) {
          console.error('❌ Error creating challenges table:', err.message);
          reject(err);
        } else {
          console.log('✅ Challenges table created');
        }
      });

      // 4️⃣ Streaks Table
      db.run(`
        CREATE TABLE IF NOT EXISTS streaks (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          family_id INTEGER UNIQUE NOT NULL,
          current_streak INTEGER DEFAULT 0,
          longest_streak INTEGER DEFAULT 0,
          last_entry_date DATE,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (family_id) REFERENCES families(id) ON DELETE CASCADE
        )
      `, (err) => {
        if (err) {
          console.error('❌ Error creating streaks table:', err.message);
          reject(err);
        } else {
          console.log('✅ Streaks table created');
        }
      });

      // 5️⃣ Competitions Table
      db.run(`
        CREATE TABLE IF NOT EXISTS competitions (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          competition_name TEXT NOT NULL,
          description TEXT,
          start_date DATE NOT NULL,
          end_date DATE NOT NULL,
          is_active INTEGER DEFAULT 1,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `, (err) => {
        if (err) {
          console.error('❌ Error creating competitions table:', err.message);
          reject(err);
        } else {
          console.log('✅ Competitions table created');
        }
      });

      // 6️⃣ Competition_Entries Table
      db.run(`
        CREATE TABLE IF NOT EXISTS competition_entries (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          competition_id INTEGER NOT NULL,
          family_id INTEGER NOT NULL,
          total_score INTEGER DEFAULT 0,
          rank INTEGER,
          joined_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (competition_id) REFERENCES competitions(id) ON DELETE CASCADE,
          FOREIGN KEY (family_id) REFERENCES families(id) ON DELETE CASCADE,
          UNIQUE(competition_id, family_id)
        )
      `, (err) => {
        if (err) {
          console.error('❌ Error creating competition_entries table:', err.message);
          reject(err);
        } else {
          console.log('✅ Competition_entries table created');
        }
      });

      // 7️⃣ Achievements Table
      db.run(`
        CREATE TABLE IF NOT EXISTS achievements (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          family_id INTEGER NOT NULL,
          badge_name TEXT NOT NULL,
          badge_description TEXT,
          earned_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (family_id) REFERENCES families(id) ON DELETE CASCADE
        )
      `, (err) => {
        if (err) {
          console.error('❌ Error creating achievements table:', err.message);
          reject(err);
        } else {
          console.log('✅ Achievements table created');
          resolve();
        }
      });

      // 8️⃣ Challenge Completions Table
      db.run(`
        CREATE TABLE IF NOT EXISTS challenge_completions (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          challenge_id INTEGER NOT NULL,
          family_id INTEGER NOT NULL,
          completed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (challenge_id) REFERENCES challenges(id) ON DELETE CASCADE,
          FOREIGN KEY (family_id) REFERENCES families(id) ON DELETE CASCADE,
          UNIQUE(challenge_id, family_id)
        )
      `, (err) => {
        if (err) {
          console.error('❌ Error creating challenge_completions table:', err.message);
        } else {
          console.log('✅ Challenge_completions table created');
        }
      });
    });
  });
};

// Run initialization if called directly
if (require.main === module) {
  initDatabase()
    .then(() => {
      console.log('🎉 Database initialized successfully!');
      process.exit(0);
    })
    .catch((err) => {
      console.error('❌ Database initialization failed:', err);
      process.exit(1);
    });
}

module.exports = initDatabase;
