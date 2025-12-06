const User = require('../models/User');
const emailService = require('../services/emailService');

// Send email to specific user
const sendEmailToUser = async (req, res) => {
  try {
    const { userId, subject, message } = req.body;
    
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    await emailService.sendNotificationEmail(user, subject, message);
    
    res.status(200).json({ 
      message: 'Email sent successfully',
      recipient: user.email 
    });
  } catch (error) {
    res.status(500).json({ 
      message: 'Failed to send email', 
      error: error.message 
    });
  }
};

// Send bulk email to all users
const sendBulkEmail = async (req, res) => {
  try {
    const { subject, message } = req.body;
    
    const users = await User.find({});
    if (users.length === 0) {
      return res.status(404).json({ message: 'No users found' });
    }

    const results = await emailService.sendBulkEmail(users, subject, message);
    
    const successful = results.filter(result => result.status === 'fulfilled').length;
    const failed = results.filter(result => result.status === 'rejected').length;
    
    res.status(200).json({ 
      message: 'Bulk email process completed',
      successful,
      failed,
      total: users.length
    });
  } catch (error) {
    res.status(500).json({ 
      message: 'Failed to send bulk email', 
      error: error.message 
    });
  }
};

module.exports = {
  sendEmailToUser,
  sendBulkEmail
};