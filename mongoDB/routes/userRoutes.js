const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { upload } = require('../middleware/upload');
const authMiddleware = require('../middleware/auth');
const { requireAdmin } = authMiddleware;

router.get('/', requireAdmin, userController.getAllUsers);
router.post('/', requireAdmin, upload.single('image'), userController.createUser);
router.get('/:id', requireAdmin, userController.getUserById);
router.put('/:id', requireAdmin, upload.single('image'), userController.updateUser);
router.delete('/:id', requireAdmin, userController.deleteUser);

module.exports = router;