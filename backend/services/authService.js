const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const FamilyModel = require('../models/FamilyModel');
const StreakModel = require('../models/StreakModel');

class AuthService {
  // Register a new family
  static async register(familyData) {
    const { family_name, email, password, members } = familyData;

    // Check if family already exists
    const existingFamily = await FamilyModel.findByEmail(email);
    if (existingFamily) {
      throw new Error('Email already registered. Please login.');
    }

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create family
    const family = await FamilyModel.create({
      family_name,
      email,
      password: hashedPassword,
      members
    });

    // Initialize streak for the family
    await StreakModel.initialize(family.id);

    // Generate JWT token
    const token = this.generateToken(family);

    return {
      token,
      family: {
        id: family.id,
        family_name: family.family_name,
        email: family.email,
        members: family.members
      }
    };
  }

  // Login
  static async login(email, password) {
    // Find family
    const family = await FamilyModel.findByEmail(email);
    if (!family) {
      throw new Error('No account found with this email.');
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, family.password);
    if (!isPasswordValid) {
      throw new Error('Invalid email or password.');
    }

    // Generate JWT token
    const token = this.generateToken(family);

    return {
      token,
      family: {
        id: family.id,
        family_name: family.family_name,
        email: family.email,
        members: family.members,
        total_score: family.total_score,
        level: family.level
      }
    };
  }

  // Generate JWT Token
  static generateToken(family) {
    const payload = {
      id: family.id,
      email: family.email,
      family_name: family.family_name
    };

    return jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );
  }

  // Verify Token
  static verifyToken(token) {
    try {
      return jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
      throw new Error('Invalid token');
    }
  }
  // Reset Password
  static async resetPassword(email, newPassword) {
    const family = await FamilyModel.findByEmail(email);
    if (!family) {
      throw new Error('No account found with this email.');
    }

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(newPassword, saltRounds);

    await FamilyModel.updatePassword(email, hashedPassword);

    return { success: true, message: 'Password has been reset successfully.' };
  }

  // Change password
  static async changePassword(email, currentPassword, newPassword) {
    const family = await FamilyModel.findByEmail(email);
    if (!family) {
      throw new Error('No account found with this email.');
    }

    // Verify current password
    const isPasswordValid = await bcrypt.compare(currentPassword, family.password);
    if (!isPasswordValid) {
      throw new Error('Current password is incorrect.');
    }

    // Hash new password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(newPassword, saltRounds);

    await FamilyModel.updatePassword(email, hashedPassword);

    return { success: true, message: 'Password changed successfully.' };
  }
}

module.exports = AuthService;
