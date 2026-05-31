/**
 * @module routes/admin
 * @description Admin route definitions with role-based access control. Requires admin role for all endpoints.
 */
const express = require('express');
const {
  getAdminVulnerabilities,
  createAdminVulnerability,
  updateAdminVulnerability,
  deleteAdminVulnerability,
  getAdminDashboard
} = require('../controllers/adminController');
const { protect, authorize } = require('../middlewares/auth');
const { ROLES } = require('../utils/constants');

const router = express.Router();

// Admin endpoints — all require authenticated admin role
router.use(protect);
router.use(authorize(ROLES.ADMIN));

router.route('/dashboard').get(getAdminDashboard);

router.route('/vulnerabilities')
  .get(getAdminVulnerabilities)
  .post(createAdminVulnerability);

router.route('/vulnerabilities/:cveId')
  .patch(updateAdminVulnerability)
  .delete(deleteAdminVulnerability);

router.options('*', (req, res) => {
  res.set('Allow', 'GET, POST, PATCH, DELETE, OPTIONS');
  res.send();
});

module.exports = router;
