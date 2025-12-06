require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const connectDB = require('./config/database');
const userRoutes = require('./routes/userRoutes');
const authRoutes = require('./routes/authRoutes');
const debugRoutes = require('./routes/debugRoutes');
const productRoutes = require('./routes/productRoutes');
const feedbackRoutes = require('./routes/feedbackRoutes');
const emailRoutes = require('./routes/emailRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

console.log('🚀 Starting server...');
console.log('Environment variables loaded:');
console.log('- PORT:', PORT);
console.log('- MONGODB_URI:', process.env.MONGODB_URI ? 'Set' : 'Not set');
console.log('- JWT_SECRET:', process.env.JWT_SECRET ? 'Set' : 'Not set');

// Connect to MongoDB
connectDB();

// Middleware
console.log('⚙️ Setting up middleware...');

// CORS configuration
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Cookie'],
  exposedHeaders: ['Set-Cookie'],
  preflightContinue: false,
  optionsSuccessStatus: 200
}));

app.use(express.json());
app.use(cookieParser());

// Add request logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  if (req.method === 'POST') {
    console.log('Request body:', req.body);
    console.log('Content-Type:', req.headers['content-type']);
  }
  next();
});

// Routes
console.log('🗺 Setting up routes...');

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'API Server is running!',
    endpoints: {
      auth: {
        register: 'POST /auth/register',
        login: 'POST /auth/login',
        profile: 'GET /auth/profile',
        changePassword: 'POST /auth/change-password'
      },
      users: {
        getAll: 'GET /users',
        create: 'POST /users',
        getById: 'GET /users/:id',
        update: 'PUT /users/:id',
        delete: 'DELETE /users/:id'
      },
      products: {
        getAll: 'GET /products',
        create: 'POST /products',
        getById: 'GET /products/:id',
        update: 'PUT /products/:id',
        delete: 'DELETE /products/:id'
      },
      feedback: {
        create: 'POST /feedback',
        getAll: 'GET /feedback'
      },
      email: {
        sendToUser: 'POST /email/send',
        sendBulk: 'POST /email/bulk'
      }
    }
  });
});

// Test route
app.get('/test', (req, res) => {
  res.json({ message: 'Test route working!' });
});

app.use('/auth', authRoutes);
app.use('/users', userRoutes);
app.use('/products', productRoutes);
app.use('/feedback', feedbackRoutes);
app.use('/email', emailRoutes);
app.use('/debug', debugRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('❌ Server error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
  console.log(`🌐 Server URL: http://localhost:${PORT}`);
  console.log('📝 Available endpoints:');
  console.log('  - POST /auth/register');
  console.log('  - POST /auth/login');
  console.log('  - GET /auth/profile');
  console.log('  - POST /auth/change-password');
  console.log('  - GET /products (get all products)');
  console.log('  - POST /products (create product)');
  console.log('  - POST /feedback (create feedback)');
  console.log('  - GET /feedback (get all feedback)');
  console.log('  - POST /email/send (send email to user)');
  console.log('  - POST /email/bulk (send bulk email)');
  console.log('  - GET /debug/users (view all users in DB)');
});