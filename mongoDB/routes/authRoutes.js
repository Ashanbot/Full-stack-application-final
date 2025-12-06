const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authMiddleware = require('../middleware/auth');
const { requireAdmin } = authMiddleware;

router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/logout', authController.logout);
router.get('/check-auth', authController.checkAuth);
router.get('/get-token', authController.getToken);
router.get('/test-token', authController.testToken);
router.get('/profile', authMiddleware, authController.getProfile);
router.post('/change-password', authController.changePassword);
router.get('/analytics', requireAdmin, authController.getUserAnalytics);

module.exports = router;