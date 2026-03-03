const AuthService = require('./services/authService');
const db = require('./config/database');

async function testLogin() {
    try {
        console.log("🚀 Testing Login Service with wrong password...");
        await AuthService.login("test_1772427533679@example.com", "WrongPassword123!");
        console.log("❌ Incorrect: Login should have refused.");
    } catch (err) {
        console.log("✅ Correctly Refused Login:", err.message);
    } finally {
        db.close();
    }
}

testLogin();
