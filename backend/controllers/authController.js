const AuthService = require('../services/authService');
const { validationResult } = require('express-validator');

class AuthController {
  // Register a new family
  static async register(req, res, next) {
    try {
      // Validate input from express-validator
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ error: errors.array()[0].msg });
      }

      const { family_name, email, password, members } = req.body;

      const result = await AuthService.register({
        family_name,
        email,
        password,
        members: parseInt(members)
      });

      res.status(201).json({
        message: 'Family registered successfully',
        ...result
      });
    } catch (error) {
      if (error.message.includes('already registered')) {
        return res.status(409).json({ error: error.message });
      }
      next(error);
    }
  }

  // Login
  static async login(req, res, next) {
    try {
      // Validate input from express-validator
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ error: errors.array()[0].msg });
      }

      const { email, password } = req.body;

      const result = await AuthService.login(email, password);

      res.status(200).json({
        message: 'Login successful',
        ...result
      });
    } catch (error) {
      if (error.message.includes('No account found') || error.message.includes('Invalid email or password')) {
        return res.status(401).json({ error: error.message });
      }
      next(error);
    }
  }

  // Get current family profile
  static async getProfile(req, res, next) {
    try {
      const FamilyModel = require('../models/FamilyModel');
      const family = await FamilyModel.findById(req.family.id);

      if (!family) {
        return res.status(404).json({ error: 'Family not found' });
      }

      res.status(200).json({ family });
    } catch (error) {
      next(error);
    }
  }
  // Reset password
  static async resetPassword(req, res, next) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ error: errors.array()[0].msg });
      }

      const { email, newPassword } = req.body;
      const result = await AuthService.resetPassword(email, newPassword);

      res.status(200).json(result);
    } catch (error) {
      if (error.message === 'No account found with this email.') {
        return res.status(404).json({ error: error.message });
      }
      next(error);
    }
  }

  // Change password (authenticated)
  static async changePassword(req, res, next) {
    try {
      const { currentPassword, newPassword } = req.body;
      const email = req.family.email;

      const result = await AuthService.changePassword(email, currentPassword, newPassword);
      res.status(200).json(result);
    } catch (error) {
      if (error.message === 'Current password is incorrect.') {
        return res.status(401).json({ error: error.message });
      }
      next(error);
    }
  }
}

module.exports = AuthController;
