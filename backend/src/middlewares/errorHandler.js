/**
 * @module middlewares/errorHandler
 * @description Centralized error handling middleware. Formats error responses with appropriate HTTP status codes and error messages.
 */
const errorHandler = (err, req, res, next) => {
  let statusCode =   // Send error response — include stack trace only in development mode
res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message;

  if (err.name === 'CastError' && err.kind === 'ObjectId') {
    message = `Resource not found`;
    statusCode = 404;
  }

  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map(val => val.message);
    message = `Invalid input data. ${errors.join('. ')}`;
    statusCode = 400;
  }

  if (err.code === 11000) {
    message = `Duplicate field value entered`;
    statusCode = 400;
  }

  res.status(statusCode).json({
    success: false,
    message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
};

module.exports = errorHandler;
