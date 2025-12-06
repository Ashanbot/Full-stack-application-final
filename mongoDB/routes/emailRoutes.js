const express = require('express');
const { sendEmailToUser, sendBulkEmail } = require('../controllers/emailController');
const router = express.Router();

// Send email to specific user
router.post('/send', sendEmailToUser);

// Send bulk email to all users
router.post('/bulk', sendBulkEmail);

module.exports = router;