const User = require('../models/User');
const { uploadToS3 } = require('../middleware/upload');
const emailService = require('./emailService');

// Get users with pagination logic
const getUsersWithPagination = async (page = 1, limit = 10) => {
  const skip = (page - 1) * limit;
  
  const [users, total] = await Promise.all([
    User.find()
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 }),
    User.countDocuments(),
  ]);
  
  const totalPages = Math.ceil(total / limit);

  return {
    total,
    page,
    pageSize: limit,
    totalPages,
    users,
  };
};

// Create user logic
const createUser = async (userData, file) => {
  // Validate required fields
  if (!userData.firstName || !userData.lastName || !userData.email) {
    throw new Error('Missing required fields: firstName, lastName, email');
  }
  
  const newUserData = {
    firstName: userData.firstName,
    lastName: userData.lastName,
    email: userData.email,
    birthDate: userData.birthDate || '',
    gender: userData.gender || ''
  };
  
  // Handle image upload if present
  if (file) {
    const uploadResult = await uploadToS3(file);
    newUserData.image = uploadResult.url;
    newUserData.imageKey = uploadResult.key;
  }
  
  const user = new User(newUserData);
  const savedUser = await user.save();
  
  // Send welcome email
  try {
    await emailService.sendRegistrationEmail(savedUser);
  } catch (emailError) {
    console.error('❌ Failed to send welcome email:', emailError.message);
  }
  
  return savedUser;
};

// Update user logic
const updateUser = async (userId, userData, file) => {
  const updateData = {
    firstName: userData.firstName,
    lastName: userData.lastName,
    email: userData.email,
    birthDate: userData.birthDate || '',
    gender: userData.gender || ''
  };
  
  // Handle image upload if present
  if (file) {
    const uploadResult = await uploadToS3(file);
    updateData.image = uploadResult.url;
    updateData.imageKey = uploadResult.key;
  }
  
  const user = await User.findByIdAndUpdate(userId, updateData, { new: true });
  if (!user) {
    throw new Error('User not found');
  }
  
  return user;
};

// Delete user logic
const deleteUser = async (userId) => {
  const user = await User.findByIdAndDelete(userId);
  if (!user) {
    throw new Error('User not found');
  }
  return { message: 'User deleted successfully!' };
};

// Get user by ID logic
const getUserById = async (userId) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new Error('User not found');
  }
  return user;
};

module.exports = {
  getUsersWithPagination,
  createUser,
  updateUser,
  deleteUser,
  getUserById
};