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

      // 9️⃣ Energy Scenarios Table
      db.run(`
        CREATE TABLE IF NOT EXISTS energy_scenarios (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          scenario_text TEXT NOT NULL,
          option_a TEXT NOT NULL,
          option_b TEXT NOT NULL,
          correct_option TEXT NOT NULL,
          educational_feedback TEXT NOT NULL,
          points_reward INTEGER DEFAULT 50,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `, (err) => {
        if (err) {
          console.error('❌ Error creating energy_scenarios table:', err.message);
        } else {
          console.log('✅ Energy Scenarios table created');
        }
      });

      // 🔟 Family Scenario Responses Table
      db.run(`
        CREATE TABLE IF NOT EXISTS family_scenario_responses (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          family_id INTEGER NOT NULL,
          scenario_id INTEGER NOT NULL,
          is_correct INTEGER NOT NULL,
          responded_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (family_id) REFERENCES families(id) ON DELETE CASCADE,
          FOREIGN KEY (scenario_id) REFERENCES energy_scenarios(id) ON DELETE CASCADE,
          UNIQUE(family_id, scenario_id)
        )
      `, (err) => {
        if (err) {
          console.error('❌ Error creating scenario responses table:', err.message);
        } else {
          console.log('✅ Scenario Responses table created');
        }
      });

      // 1️⃣1️⃣ Quizzes Table
      db.run(`
        CREATE TABLE IF NOT EXISTS quizzes (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          title TEXT NOT NULL,
          description TEXT,
          points_reward INTEGER DEFAULT 100,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `, (err) => {
        if (err) console.error('❌ Error creating quizzes table:', err.message);
        else console.log('✅ Quizzes table created');
      });

      // 1️⃣2️⃣ Quiz Questions Table
      db.run(`
        CREATE TABLE IF NOT EXISTS quiz_questions (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          quiz_id INTEGER NOT NULL,
          question_text TEXT NOT NULL,
          option_a TEXT NOT NULL,
          option_b TEXT NOT NULL,
          option_c TEXT,
          option_d TEXT,
          correct_option TEXT NOT NULL,
          feedback TEXT,
          FOREIGN KEY (quiz_id) REFERENCES quizzes(id) ON DELETE CASCADE
        )
      `, (err) => {
        if (err) console.error('❌ Error creating quiz_questions table:', err.message);
        else console.log('✅ Quiz Questions table created');
      });

      // 1️⃣3️⃣ Family Quiz Completions Table
      db.run(`
        CREATE TABLE IF NOT EXISTS quiz_completions (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          family_id INTEGER NOT NULL,
          quiz_id INTEGER NOT NULL,
          score INTEGER NOT NULL,
          earned_badge TEXT,
          completed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (family_id) REFERENCES families(id) ON DELETE CASCADE,
          FOREIGN KEY (quiz_id) REFERENCES quizzes(id) ON DELETE CASCADE,
          UNIQUE(family_id, quiz_id)
        )
      `, (err) => {
        if (err) console.error('❌ Error creating quiz_completions table:', err.message);
        else console.log('✅ Quiz Completions table created');
      });

      // 1️⃣4️⃣ Energy Predictions Table
      db.run(`
        CREATE TABLE IF NOT EXISTS energy_predictions (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          family_id INTEGER NOT NULL,
          target_date DATE NOT NULL,
          predicted_trend TEXT NOT NULL, -- 'less', 'more', 'same'
          actual_trend TEXT,
          is_accurate INTEGER, -- null until verified
          points_earned INTEGER DEFAULT 0,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (family_id) REFERENCES families(id) ON DELETE CASCADE,
          UNIQUE(family_id, target_date)
        )
      `, (err) => {
        if (err) console.error('❌ Error creating energy_predictions table:', err.message);
        else console.log('✅ Energy Predictions table created');
      });

      // 1️⃣5️⃣ Streak Boosters Table
      db.run(`
        CREATE TABLE IF NOT EXISTS streak_boosters (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          family_id INTEGER NOT NULL,
          target_date DATE NOT NULL,
          is_accepted INTEGER DEFAULT 0,
          is_fulfilled INTEGER DEFAULT 0,
          points_reward INTEGER DEFAULT 100,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (family_id) REFERENCES families(id) ON DELETE CASCADE,
          UNIQUE(family_id, target_date)
        )
      `, (err) => {
        if (err) console.error('❌ Error creating streak_boosters table:', err.message);
        else {
          console.log('✅ Streak Boosters table created');
          resolve();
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
