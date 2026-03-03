const AuthService = require('./services/authService');
const db = require('./config/database');

async function testRegister() {
    try {
        console.log("🚀 Testing Registration Service...");
        const result = await AuthService.register({
            family_name: "Test Family",
            email: "test_" + Date.now() + "@example.com",
            password: "Password123!",
            members: 4
        });
        console.log("✅ Registration Successful:", result);
    } catch (err) {
        console.error("❌ Registration Failed:", err);
    } finally {
        db.close();
    }
}

testRegister();
