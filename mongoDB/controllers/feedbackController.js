const feedbackService = require('../services/feedbackService');

// Create feedback
exports.createFeedback = async (req, res) => {
  try {
    const token = req.cookies.token;
    const savedFeedback = await feedbackService.createFeedback(token, req.body);
    res.status(201).json(savedFeedback);
  } catch (error) {
    if (error.message === 'No token provided') {
      return res.status(401).json({ error: error.message });
    }
    if (error.message === 'Admin users cannot submit feedback') {
      return res.status(403).json({ error: error.message });
    }
    res.status(400).json({ error: error.message });
  }
};

// Get all feedback
exports.getAllFeedback = async (req, res) => {
  try {
    const token = req.cookies.token;
    const feedback = await feedbackService.getAllFeedback(token);
    res.json(feedback);
  } catch (error) {
    if (error.message === 'No token provided') {
      return res.status(401).json({ error: error.message });
    }
    res.status(500).json({ error: error.message });
  }
};