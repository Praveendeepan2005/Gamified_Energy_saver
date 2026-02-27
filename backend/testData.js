const bcrypt = require('bcrypt');
const db = require('./config/database');

async function createTestData() {
  console.log('🌱 Creating test data...\n');

  try {
    // Hash password for test accounts
    const hashedPassword = await bcrypt.hash('password123', 10);

    // Create 5 test families
    const families = [
      { name: 'The Smith Family', email: 'smiths@example.com', members: 4, score: 450, level: 7 },
      { name: 'Johnson Household', email: 'johnsons@example.com', members: 3, score: 320, level: 6 },
      { name: 'Green Family', email: 'greens@example.com', members: 5, score: 580, level: 8 },
      { name: 'Brown Residence', email: 'browns@example.com', members: 2, score: 150, level: 4 },
      { name: 'Davis Home', email: 'davis@example.com', members: 6, score: 720, level: 9 }
    ];

    const familyIds = [];
    console.log('Creating families...');
    for (const family of families) {
      await new Promise((resolve, reject) => {
        db.run(
          `INSERT INTO families (family_name, email, password, members, total_score, level) 
           VALUES (?, ?, ?, ?, ?, ?)`,
          [family.name, family.email, hashedPassword, family.members, family.score, family.level],
          function (err) {
            if (err) {
              console.log(`  ❌ ${family.name}: ${err.message}`);
              reject(err);
            } else {
              const newId = this.lastID;
              familyIds.push(newId);
              console.log(`  ✅ ${family.name} (ID: ${newId})`);

              // Initialize streak for each family
              db.run(
                `INSERT INTO streaks (family_id, current_streak, longest_streak) VALUES (?, ?, ?)`,
                [newId, Math.floor(Math.random() * 15), Math.floor(Math.random() * 30) + 5],
                (err) => {
                  if (err) console.log(`    ⚠️  Streak error: ${err.message}`);
                }
              );

              resolve();
            }
          }
        );
      });
    }

    // Create sample challenges
    console.log('\nCreating challenges...');
    const challenges = [
      {
        title: 'Energy Saver Week',
        description: 'Keep your daily usage under 15 kWh for 7 consecutive days',
        target_units: 15,
        reward_points: 100,
        start_date: '2026-02-10',
        end_date: '2026-02-28'
      },
      {
        title: 'Weekend Warrior',
        description: 'Reduce your weekend energy usage by 20%',
        target_units: 12,
        reward_points: 50,
        start_date: '2026-02-01',
        end_date: '2026-02-28'
      },
      {
        title: 'Ultra Efficient',
        description: 'Maintain usage below 10 kWh for any single day',
        target_units: 10,
        reward_points: 75,
        start_date: '2026-02-01',
        end_date: '2026-03-31'
      }
    ];

    for (const challenge of challenges) {
      await new Promise((resolve, reject) => {
        db.run(
          `INSERT INTO challenges (title, description, target_units, reward_points, start_date, end_date) 
           VALUES (?, ?, ?, ?, ?, ?)`,
          [challenge.title, challenge.description, challenge.target_units, challenge.reward_points,
          challenge.start_date, challenge.end_date],
          function (err) {
            if (err) {
              console.log(`  ❌ ${challenge.title}: ${err.message}`);
              reject(err);
            } else {
              console.log(`  ✅ ${challenge.title} (${challenge.reward_points} pts)`);
              resolve();
            }
          }
        );
      });
    }

    // Create sample energy logs for first family
    console.log('\nCreating sample energy logs for Smith Family...');
    const energyData = [
      { date: '2026-02-06', units: 18.5, score: 5 },
      { date: '2026-02-07', units: 16.2, score: 10 },
      { date: '2026-02-08', units: 14.8, score: 10 },
      { date: '2026-02-09', units: 13.5, score: 30 },
      { date: '2026-02-10', units: 15.0, score: -5 },
      { date: '2026-02-11', units: 12.8, score: 30 },
      { date: '2026-02-12', units: 11.5, score: 30 }
    ];

    const smithId = familyIds[0];
    for (const log of energyData) {
      await new Promise((resolve, reject) => {
        db.run(
          `INSERT INTO energy_logs (family_id, date, units_consumed, calculated_score) 
           VALUES (?, ?, ?, ?)`,
          [smithId, log.date, log.units, log.score],
          function (err) {
            if (err) {
              console.log(`  ❌ ${log.date}: ${err.message}`);
              reject(err);
            } else {
              console.log(`  ✅ ${log.date}: ${log.units} kWh (${log.score > 0 ? '+' : ''}${log.score} pts)`);
              resolve();
            }
          }
        );
      });
    }

    // Create sample achievements
    console.log('\nCreating sample achievements...');
    const achievements = [
      { family_id: familyIds[0], name: 'First Log', description: 'Logged your first energy entry' },
      { family_id: familyIds[0], name: '7-Day Streak', description: 'Maintained savings for 7 days' },
      { family_id: familyIds[2], name: '14-Day Streak', description: 'Maintained savings for 14 days' },
      { family_id: familyIds[4], name: '30-Day Streak', description: 'Maintained savings for 30 days - Amazing!' }
    ];

    for (const achievement of achievements) {
      await new Promise((resolve, reject) => {
        db.run(
          `INSERT INTO achievements (family_id, badge_name, badge_description) 
           VALUES (?, ?, ?)`,
          [achievement.family_id, achievement.name, achievement.description],
          function (err) {
            if (err) {
              console.log(`  ❌ ${achievement.name}: ${err.message}`);
              reject(err);
            } else {
              console.log(`  ✅ ${achievement.name} (Family ${achievement.family_id})`);
              resolve();
            }
          }
        );
      });
    }

    console.log('\n✨ Test data created successfully!\n');
    console.log('📝 Test Accounts:');
    console.log('  Email: smiths@example.com');
    console.log('  Email: johnsons@example.com');
    console.log('  Email: greens@example.com');
    console.log('  Email: browns@example.com');
    console.log('  Email: davis@example.com');
    console.log('  Password (all): password123\n');

    process.exit(0);

  } catch (error) {
    console.error('❌ Error creating test data:', error);
    process.exit(1);
  }
}

// Run if called directly
if (require.main === module) {
  createTestData();
}

module.exports = createTestData;
