const ScenarioModel = require('./models/ScenarioModel');
const db = require('./config/database');

const scenarios = [
    {
        scenario_text: "It is daytime and there is sufficient natural light in the room. What is the most energy-efficient action?",
        option_a: "Turn off the electric lights",
        option_b: "Keep the lights on for extra brightness",
        correct_option: "A",
        educational_feedback: "Utilizing natural light is a zero-cost way to save energy. Even small bulbs add up when left on all day.",
        points_reward: 50
    },
    {
        scenario_text: "You are leaving your home for a weekend trip in the summer.",
        option_a: "Turn off the AC completely",
        option_b: "Keep the AC on at a low temperature so the house is cool when you return",
        correct_option: "A",
        educational_feedback: "Turning off the AC when the house is empty for days saves significant energy. Modern ACs can cool a home quickly upon return.",
        points_reward: 50
    },
    {
        scenario_text: "You have a small load of laundry but forgot to change the machine settings.",
        option_a: "Wait until you have a full load of laundry",
        option_b: "Run the machine for the small load immediately",
        correct_option: "A",
        educational_feedback: "Washing machines use nearly the same amount of water and electricity for small and full loads. Waiting for a full load maximizes efficiency.",
        points_reward: 50
    },
    {
        scenario_text: "Your refrigerator is currently half-empty.",
        option_a: "Keep it half-empty",
        option_b: "Fill the empty space with water bottles",
        correct_option: "B",
        educational_feedback: "A full refrigerator retains cold better than an empty one. When you open the door, less cold air escapes if the space is filled with items.",
        points_reward: 50
    },
    {
        scenario_text: "Your phone is finished charging and shows 100%.",
        option_a: "Unplug both the phone and the charger from the wall",
        option_b: "Unplug just the phone but leave the charger in the socket",
        correct_option: "A",
        educational_feedback: "Chargers consume 'vampire' energy even when not connected to a device. Unplugging them saves power over time.",
        points_reward: 50
    },
    {
        scenario_text: "You want to boil water for a single cup of tea.",
        option_a: "Fill the kettle to the maximum mark",
        option_b: "Fill the kettle with only the amount of water you need",
        correct_option: "B",
        educational_feedback: "Boiling extra water takes more time and energy. Only boiling what you need can save a significant amount of electricity annually.",
        points_reward: 50
    },
    {
        scenario_text: "The sun is shining directly into your windows on a hot summer afternoon.",
        option_a: "Keep the curtains open to enjoy the view",
        option_b: "Close the curtains or blinds",
        correct_option: "B",
        educational_feedback: "Closing curtains helps block solar heat gain, reducing the workload on your AC and keeping your home naturally cooler.",
        points_reward: 50
    }
];

const seedScenarios = async () => {
    try {
        const count = await new Promise((resolve, reject) => {
            db.get('SELECT COUNT(*) as count FROM energy_scenarios', (err, row) => {
                if (err) reject(err);
                else resolve(row.count);
            });
        });

        if (count > 0) {
            console.log('ℹ️ Scenarios already exist, skipping seed.');
            return;
        }

        console.log('🌱 Seeding energy scenarios...');
        await ScenarioModel.seed(scenarios);
        console.log('✅ Scenarios seeded successfully!');
    } catch (error) {
        console.error('❌ Error seeding scenarios:', error.message);
    }
};

module.exports = seedScenarios;
