const express = require('express');
const router = express.Router();
const Auth = require('../models/Auth');

// Debug route to see all users in database
router.get('/users', async (req, res) => {
  try {
    const users = await Auth.find({}).select('-password');
    res.json({
      count: users.length,
      users: users
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;