const Auth = require('../models/Auth');
const jwt = require('jsonwebtoken');
const authService = require('../services/authService');

// Register user
exports.register = async (req, res) => {
  try {
    console.log('📝 Registration request received');
    console.log('Request body:', JSON.stringify(req.body, null, 2));
    
    const { firstName, lastName, email, mobile, birthDate, gender, userType } = req.body;
    
    // Detailed field validation
    const missingFields = [];
    if (!firstName) missingFields.push('firstName');
    if (!lastName) missingFields.push('lastName');
    if (!email) missingFields.push('email');
    if (!mobile) missingFields.push('mobile');
    if (!birthDate) missingFields.push('birthDate');
    if (!gender) missingFields.push('gender');
    if (!userType) missingFields.push('userType');
    
    if (missingFields.length > 0) {
      console.error('❌ Missing required fields:', missingFields);
      return res.status(400).json({ 
        error: `Missing required fields: ${missingFields.join(', ')}`,
        missingFields 
      });
    }

    const { user, token } = await authService.registerUser(req.body);
    console.log('✅ User registered successfully with ID:', user._id);

    // Set JWT token in cookie
    // res.cookie('token', token, {
    //   httpOnly: true,
    //   secure: process.env.NODE_ENV === 'production',
    //   sameSite: 'strict',
    //   maxAge: 24 * 60 * 60 * 1000 // 24 hours
    // });

    res.status(201).json({
      message: 'User registered successfully!',
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        mobile: user.mobile,
        birthDate: user.birthDate,
        gender: user.gender,
        userType: user.userType
      }
    });
    
  } catch (error) {
    console.error('❌ Registration failed:', error.message);
    
    if (error.code === 11000) {
      return res.status(400).json({ error: 'Email already exists' });
    }
    
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ 
        error: 'Validation failed',
        details: validationErrors 
      });
    }
    
    res.status(500).json({ 
      error: 'Server error during registration',
      details: error.message 
    });
  }
};

// Login user
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const { user, token } = await authService.loginUser(email, password);
    console.log('🍪 Setting cookie with token for user:', user.email);

    // Set JWT token in cookie
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 24 * 60 * 60 * 1000 // 24 hours
    });
    console.log('✅ Cookie set successfully');

    res.json({
      message: 'Login successful!',
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        mobile: user.mobile,
        birthDate: user.birthDate,
        gender: user.gender,
        userType: user.userType
      }
    });
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
};

// Logout user - Single logout function
exports.logout = async (req, res) => {
  try {
    res.clearCookie('token', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/'
    });
    console.log('🚪 User logged out - JWT token cleared');
    res.json({ message: 'Logged out successfully!' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Check if user is authenticated - for auto-logout
exports.checkAuth = async (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ authenticated: false });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret');
    res.json({ authenticated: true, user: decoded });
  } catch (error) {
    res.status(401).json({ authenticated: false });
  }
};

// Get JWT token from backend
exports.getToken = async (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ error: 'No token found' });
    }
    
    res.json({ token });
  } catch (error) {
    console.error('Get token error:', error);
    res.status(400).json({ error: error.message });
  }
};

// Test JWT token decoding
exports.testToken = async (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ error: 'No token found' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret');
    console.log('Decoded token:', decoded);
    
    const user = await Auth.findById(decoded.id).select('-password');
    console.log('User found:', !!user);
    
    res.json({ decoded, user });
  } catch (error) {
    console.error('Test token error:', error);


    
    res.status(400).json({ error: error.message });
  }
};

// Get user profile - decode JWT token and fetch user details by ID
exports.getProfile = async (req, res) => {
  try {
    // Get token from cookies
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }

    // Decode JWT token to get user ID
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret');
    console.log('Decoded JWT token:', decoded);
    console.log('Getting profile for user ID:', decoded.id);
    
    // Fetch user details from database using ID from JWT token
    const user = await Auth.findById(decoded.id).select('-password');
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    console.log('User found in database:', user.firstName, user.email);
    res.json(user);
  } catch (error) {
    console.error('Get profile error:', error);
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ error: 'Invalid token' });
    }
    res.status(400).json({ error: error.message });
  }
};

// Change password
exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ error: 'Current password and new password are required' });
    }
    
    // Get token from cookies
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }
    
    // Decode JWT token to get user ID
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret');
    
    const result = await authService.changeUserPassword(decoded.id, currentPassword, newPassword);
    console.log('✅ Password changed successfully');
    res.json(result);
  } catch (error) {
    console.error('Change password error:', error);
    res.status(500).json({ error: error.message });
  }
};

// Get user analytics for reports - using registered users only
exports.getUserAnalytics = async (req, res) => {
  try {
    console.log('📊 Generating analytics from registered users...');
    
    const analytics = await authService.getUserAnalytics();
    console.log('📈 Analytics generated successfully');
    
    res.json(analytics);
  } catch (error) {
    console.error('Get user analytics error:', error);
    res.status(500).json({ error: error.message });
  }
};