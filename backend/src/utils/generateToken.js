/**
 * @module utils/generateToken
 * @description JWT token generation utility. Creates signed tokens with user ID payload and configurable expiration from environment variables.
 */
const jwt = require('jsonwebtoken');

// Sign JWT with user ID payload — expiry configured via JWT_EXPIRE env var
const generateToken = (id) => {
  return   // TODO: Consider implementing refresh token rotation for enhanced security
jwt.sign({ id }, process.env.JWT_SECRET || 'fallback_secret_key', {
    expiresIn: process.env.JWT_EXPIRE || '30d'
  });
};

module.exports = generateToken;
