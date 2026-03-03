const jwt = require('jsonwebtoken');
const FamilyModel = require('../models/FamilyModel');

const authMiddleware = async (req, res, next) => {
  try {
    // Get token from header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'No token provided. Authorization denied.' });
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix

    // Verify token
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      return res.status(401).json({ error: 'Invalid or expired token. Authorization denied.' });
    }

    if (!decoded || !decoded.id) {
      return res.status(401).json({ error: 'Malformed token. Authorization denied.' });
    }

    // Check if family still exists in DB (crucial after wipes or deletions)
    const family = await FamilyModel.findById(decoded.id);
    if (!family) {
      return res.status(401).json({ error: 'User account no longer exists. Please register again.' });
    }

    // Add family info to request
    req.family = {
      id: family.id,
      email: family.email,
      family_name: family.family_name
    };

    if (typeof next === 'function') {
      next();
    } else {
      console.error('Next is not a function in authMiddleware');
      res.status(500).json({ error: 'Internal server error in middleware chain' });
    }
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Token expired. Please login again.' });
    }
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ error: 'Invalid token. Authorization denied.' });
    }
    console.error('Auth Middleware Error:', error);
    return res.status(500).json({ error: 'Server error during authentication' });
  }
};

module.exports = authMiddleware;
