const AuthService = require('../services/authService');
const { validationResult } = require('express-validator');

class AuthController {
  // Register a new family
  static async register(req, res, next) {
    try {
      // Validate input
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { family_name, email, password, members } = req.body;

      // Validate required fields
      if (!family_name || !email || !password || !members) {
        return res.status(400).json({ error: 'All fields are required' });
      }

      // Validate members is a number
      if (isNaN(members) || members < 1) {
        return res.status(400).json({ error: 'Members must be a positive number' });
      }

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
      if (error.message === 'Email already registered') {
        return res.status(409).json({ error: error.message });
      }
      next(error);
    }
  }

  // Login
  static async login(req, res, next) {
    try {
      const { email, password } = req.body;

      // Validate required fields
      if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' });
      }

      const result = await AuthService.login(email, password);

      res.status(200).json({
        message: 'Login successful',
        ...result
      });
    } catch (error) {
      if (error.message === 'Invalid credentials') {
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
}

module.exports = AuthController;
