const Auth = require('../models/Auth');
const jwt = require('jsonwebtoken');
const emailService = require('./emailService');

// Generate random password
const generatePassword = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let password = '';
  for (let i = 0; i < 8; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return password;
};

// JWT Token Generator
const generateToken = (user) => {
  return jwt.sign({ 
    id: user._id,
    firstName: user.firstName,
    email: user.email,
    userType: user.userType || 'customer'
  }, process.env.JWT_SECRET || 'fallback-secret', {
    expiresIn: '2d'
  });
};

// Register user logic
const registerUser = async (userData) => {
  const { firstName, lastName, email, mobile, birthDate, gender, userType } = userData;
  
  // Generate random password
  const generatedPassword = generatePassword();
  
  // Check if user exists
  const existingUser = await Auth.findOne({ email });
  if (existingUser) {
    throw new Error('User already exists with this email');
  }

  // Create user
  const user = new Auth({
    firstName: firstName.trim(),
    lastName: lastName.trim(),
    email: email.toLowerCase().trim(),
    password: generatedPassword,
    mobile: mobile.trim(),
    birthDate,
    gender,
    userType
  });

  const savedUser = await user.save();
  
  // Send registration email
  try {
    await emailService.sendRegistrationEmail(savedUser, generatedPassword);
  } catch (emailError) {
    console.error('❌ Failed to send registration email:', emailError.message);
  }

  return { user: savedUser, token: generateToken(savedUser) };
};

// Login user logic
const loginUser = async (email, password) => {
  const user = await Auth.findOne({ email });
  if (!user) {
    throw new Error('Invalid email or password');
  }

  const isPasswordValid = await user.comparePassword(password);
  if (!isPasswordValid) {
    throw new Error('Invalid email or password');
  }

  return { user, token: generateToken(user) };
};

// Change password logic
const changeUserPassword = async (userId, currentPassword, newPassword) => {
  const user = await Auth.findById(userId);
  if (!user) {
    throw new Error('User not found');
  }
  
  const isCurrentPasswordValid = await user.comparePassword(currentPassword);
  if (!isCurrentPasswordValid) {
    throw new Error('Current password is incorrect');
  }
  
  user.password = newPassword;
  await user.save();
  
  return { message: 'Password changed successfully!' };
};

// User analytics logic
const getUserAnalytics = async () => {
  const twelveMonthsAgo = new Date();
  twelveMonthsAgo.setMonth(twelveMonthsAgo.getMonth() - 12);
  
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const [totalUsers, genderStats, userTypeStats, userGrowth, recentUsers] = await Promise.all([
    Auth.countDocuments(),
    Auth.aggregate([{ $group: { _id: '$gender', count: { $sum: 1 } } }]),
    Auth.aggregate([{ $group: { _id: '$userType', count: { $sum: 1 } } }]),
    Auth.aggregate([
      { $match: { createdAt: { $gte: twelveMonthsAgo } } },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]),
    Auth.countDocuments({ createdAt: { $gte: thirtyDaysAgo } })
  ]);

  return {
    totalUsers,
    genderStats,
    userTypeStats,
    userGrowth,
    recentUsers
  };
};

module.exports = {
  generatePassword,
  generateToken,
  registerUser,
  loginUser,
  changeUserPassword,
  getUserAnalytics
};