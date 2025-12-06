const User = require('../models/User');
const userService = require('../services/userService');

// Get users with pagination
exports.getAllUsers = async (req, res) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    
    console.log('📊 Pagination params:', { page, limit });
    console.log('📊 Query params:', req.query);

    const result = await userService.getUsersWithPagination(page, limit);
    console.log(`📊 Fetched ${result.users.length} users from DB (requested: ${limit})`);
    console.log(`📊 Total users in DB: ${result.total}`);
    
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// Create user
exports.createUser = async (req, res) => {
  try {
    console.log('Received body:', req.body);
    console.log('Received file:', req.file);
    
    const savedUser = await userService.createUser(req.body, req.file);
    console.log('Saved user:', savedUser);
    
    res.status(201).json({ ...savedUser.toObject(), message: 'User created successfully!' });
  } catch (error) {
    console.error('Save error:', error);
    res.status(400).json({ error: error.message });
  }
};

// Get single user
exports.getUserById = async (req, res) => {
  try {
    const user = await userService.getUserById(req.params.id);
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update user
exports.updateUser = async (req, res) => {
  try {
    console.log('Update - Received body:', req.body);
    console.log('Update - Received file:', req.file);
    
    const user = await userService.updateUser(req.params.id, req.body, req.file);
    res.json({ ...user.toObject(), message: 'User updated successfully!' });
  } catch (error) {
    console.error('Update error:', error);
    res.status(400).json({ error: error.message });
  }
};

// Delete user
exports.deleteUser = async (req, res) => {
  try {
    const result = await userService.deleteUser(req.params.id);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};