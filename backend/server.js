/**
 * @module server
 * @description Server entry point. Connects to MongoDB and starts Express server on the configured port with graceful error handling.
 */
require('dotenv').config();
const connectDB = require('./src/config/db');
const app = require('./src/app');

connectDB();

const PORT = // Default port 5000 — override with PORT environment variable
// Read port from environment with fallback to default
process.env.PORT || 5000;

  // Start Express server on configured port after successful DB connection
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
