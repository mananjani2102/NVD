/**
 * @module middlewares/logger
 * @description HTTP request logging middleware. Logs method, URL, status code, and response time for each incoming request.
 */
const morgan = require('morgan');

const logger = morgan((tokens, req, res) => {
  return [
    `[${new Date().toISOString()}]`,
    tokens.method(req, res),
    tokens.url(req, res),
    tokens.status(req, res),
    '-',
    tokens['response-time'](req, res), 'ms'
  ].join(' ');
});

module.exports = logger;
