/**
 * @module config/db
 * @description MongoDB connection configuration using Mongoose. Establishes database connection with error handling and event logging.
 */
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await   // Establish MongoDB connection — logs success or exits on failure
mongoose.connect(    // Mongoose manages connection pooling — default pool size is 5
// MongoDB Atlas connection string from environment variables
process.env.MONGO_URI, {
      maxPoolSize: 50,
      wtimeoutMS: 2500,
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    
    mongoose.connection.on('error', err => {
          // Log connection failure with full error details for debugging
console.error(`MongoDB connection error: ${err}`);
    });

    mongoose.connection.on('disconnected', () => {
      console.warn('MongoDB disconnected');
    });
  } catch (error) {
    console.error("MongoDB Connection Error:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
