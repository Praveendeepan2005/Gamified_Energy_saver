try {
    const bcrypt = require('bcrypt');
    const jwt = require('jsonwebtoken');
    const express = require('express');
    const sqlite3 = require('sqlite3');
    console.log('✅ All core dependencies required successfully.');

    // Mock family data
    const family = { id: 1, family_name: "Test", email: "test@example.com" };
    process.env.JWT_SECRET = "test_secret";

    const token = jwt.sign(family, process.env.JWT_SECRET, { expiresIn: '1h' });
    console.log('✅ JWT signing works.');

    bcrypt.hash("password", 10).then(hash => {
        console.log('✅ Bcrypt hashing works.');
        return bcrypt.compare("password", hash);
    }).then(res => {
        console.log('✅ Bcrypt comparison works:', res);
    }).catch(err => {
        console.error('❌ Bcrypt error:', err);
    });

} catch (err) {
    console.error('❌ Dependency error:', err);
}
