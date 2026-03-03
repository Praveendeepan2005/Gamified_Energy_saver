const QuizModel = require('./models/QuizModel');

const seedActivities = () => {
    console.log('🌱 Seeding energy awareness activities...');
    try {
        QuizModel.seedInitialData();
        console.log('✅ Activities seeded successfully!');
    } catch (error) {
        console.error('❌ Error seeding activities:', error);
    }
};

module.exports = seedActivities;
