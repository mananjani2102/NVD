const express = require('express');
const {
  getProfile,
  getDashboard,
  generateToken,
  verifyToken,
  refreshToken,
  getAdmin,
  getUser,
  logout
} = require('../controllers/jwtController');
const { protect, authorize } = require('../middlewares/auth');
const { ROLES } = require('../utils/constants');

const router = express.Router();

router.post('/generate-token', generateToken);
router.post('/verify-token', verifyToken);
router.post('/refresh-token', refreshToken);

router.get('/profile', protect, getProfile);
router.get('/dashboard', protect, getDashboard);
router.delete('/logout', protect, logout);

router.get('/user', protect, authorize(ROLES.USER, ROLES.ADMIN), getUser);
router.get('/admin', protect, authorize(ROLES.ADMIN), getAdmin);

router.options('*', (req, res) => {
  res.set('Allow', 'GET, POST, DELETE, OPTIONS');
  res.send();
});

module.exports = router;
\n\n// TODO: Implement core logic for jwtRoutes.js\n
