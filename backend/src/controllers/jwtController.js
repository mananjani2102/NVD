/**
 * @module controllers/jwt
 * @description JWT token verification controller. Validates token integrity and returns decoded payload for client-side auth state management.
 */
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_key';

exports.getProfile = (req, res) => {
  res.json({ success: true, user: req.user, message: 'JWT protected profile accessed' });
};

exports.getDashboard = (req, res) => {
  res.json({ success: true, message: 'JWT protected dashboard accessed' });
};

exports.generateToken = (req, res) => {
  const payload = { id: req.body.id || 'test-user-id', role: req.body.role || 'user' };
  const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });
  res.json({ success: true, token });
};

// Verify JWT token validity and return decoded user payload
exports.verifyToken = (req, res) => {
  let token = req.body.token;
  if (!token && req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(400).json({ success: false, message: 'Token is required. Send it in body as { "token": "..." } or as Authorization: Bearer header' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    res.json({ success: true, valid: true, decoded });
  } catch (error) {
    res.status(401).json({ success: false, valid: false, message: 'Token is invalid or expired', error: error.message });
  }
};

exports.refreshToken = (req, res) => {
  let token = req.body.token;
  if (!token && req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(400).json({ success: false, message: 'Token is required. Send it in body as { "token": "..." } or as Authorization: Bearer header' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET, { ignoreExpiration: true });
    const newToken = jwt.sign({ id: decoded.id, role: decoded.role }, JWT_SECRET, { expiresIn: '1h' });
    res.json({ success: true, token: newToken });
  } catch (error) {
    res.status(401).json({ success: false, message: 'Token is invalid and cannot be refreshed', error: error.message });
  }
};

exports.getAdmin = (req, res) => {
  res.json({ success: true, message: 'Admin JWT route accessed', user: req.user });
};

exports.getUser = (req, res) => {
  res.json({ success: true, message: 'User JWT route accessed', user: req.user });
};

exports.logout = (req, res) => {
  res.json({ success: true, message: 'Logged out successfully' });
};
