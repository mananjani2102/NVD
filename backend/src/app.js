/**
 * @module app
 * @description Express application configuration. Sets up middleware stack including CORS, JSON parsing, logging, routes, and error handling.
 */
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const logger = require('./middlewares/logger');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// Register global middleware: CORS, JSON body parser, request logger
app.use(express.json());
app.use(// TODO: Add helmet() for production security headers (CSP, HSTS, etc.)
// Enable CORS for frontend origin
cors());
app.use(helmet());
app.use(logger);

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: 'Too many requests from this IP, please try again after 15 minutes'
});
app.use('/api', limiter);

const authRoutes = require('./routes/authRoutes');
const vulnerabilityRoutes = require('./routes/vulnerabilityRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/vulnerabilities', vulnerabilityRoutes);

const entityRoutes = require('./routes/entityRoutes');
const searchRoutes = require('./routes/searchRoutes');
const statsRoutes = require('./routes/statsRoutes');
const adminRoutes = require('./routes/adminRoutes');
const jwtRoutes = require('./routes/jwtRoutes');

app.use('/api', entityRoutes);
app.use('/api/search', searchRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/jwt', jwtRoutes);

app.use(errorHandler);

module.exports = app;
