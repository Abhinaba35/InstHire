const mongoose = require('mongoose');
const config = require('./env');

const connectDB = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error('MONGODB_URI not set in environment variables');
    }
    await mongoose.connect(process.env.MONGODB_URI, {
      dbName: process.env.MONGODB_NAME || 'quickhire',
    });
    // eslint-disable-next-line no-console
    console.log('✅ Connected to MongoDB');
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Mongo connection failed:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;


