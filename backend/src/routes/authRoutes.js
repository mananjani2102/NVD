/**
 * @module routes/auth
 * @description Authentication route definitions. Maps POST /register, POST /login, and GET /profile endpoints to auth controller handlers.
 */
const express = require('express');
const { register, login, getProfile, registerAdmin } = require('../controllers/authController');
const { protect } = require('../middlewares/auth');

const router = express.Router();

// TODO: Add rate limiting middleware to prevent brute-force login attempts
router.post('/register', register);
router.post('/register-admin', registerAdmin);
router.post('/login', login);
router.get('/profile', protect, getProfile);

module.exports = router;
