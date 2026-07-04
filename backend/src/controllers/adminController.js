/**
 * @module controllers/admin
 * @description Admin controller for user management operations. Provides endpoints for listing users and updating user roles.
 */
const Vulnerability = require('../models/Vulnerability');
const QueryBuilder = require('../services/queryBuilder');

exports.getAdminVulnerabilities = async (req, res, next) => {
  try {
    const builder = new QueryBuilder(Vulnerability.find(), req.query).paginate().sort().limitFields();
    const data = await builder.query.lean();
    res.json({ success: true, count: data.length, data });
  } catch (error) { next(error); }
};

exports.createAdminVulnerability = async (req, res, next) => {
  try {
    const data = await Vulnerability.create(req.body);
    res.status(201).json({ success: true, data });
  } catch (error) { next(error); }
};

exports.updateAdminVulnerability = async (req, res, next) => {
  try {
    const data = await Vulnerability.findOneAndUpdate({ cveId: req.params.cveId }, req.body, { new: true, runValidators: true });
    if (!data) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, data });
  } catch (error) { next(error); }
};

exports.deleteAdminVulnerability = async (req, res, next) => {
  try {
    const data = await Vulnerability.findOneAndDelete({ cveId: req.params.cveId });
    if (!data) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, data: {} });
  } catch (error) { next(error); }
};

exports.getAdminDashboard = async (req, res, next) => {
  try {
    const totalVulnerabilities = await Vulnerability.countDocuments();
    res.json({
      success: true,
      data: {
        totalVulnerabilities,
        message: 'Welcome to Admin Dashboard'
      }
    });
  } catch (error) { next(error); }
};
