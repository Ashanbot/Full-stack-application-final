const Feedback = require('../models/Feedback');
const jwt = require('jsonwebtoken');

// Verify JWT token logic
const verifyToken = (token) => {
  if (!token) {
    throw new Error('No token provided');
  }
  return jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret');
};

// Create feedback logic
const createFeedback = async (token, feedbackData) => {
  const decoded = verifyToken(token);
  
  // Block admin users from creating feedback
  if (decoded.userType === 'admin') {
    throw new Error('Admin users cannot submit feedback');
  }
  
  const { content, rating } = feedbackData;
  
  if (!content || !rating) {
    throw new Error('Content and rating are required');
  }
  
  const feedback = new Feedback({
    userId: decoded.id,
    userName: decoded.firstName,
    content: content.trim(),
    rating: parseInt(rating)
  });

  const savedFeedback = await feedback.save();
  return savedFeedback;
};

// Get all feedback logic
const getAllFeedback = async (token) => {
  verifyToken(token);
  
  const feedback = await Feedback.find()
    .sort({ createdAt: -1 })
    .limit(50);
    
  return feedback;
};

module.exports = {
  verifyToken,
  createFeedback,
  getAllFeedback
};