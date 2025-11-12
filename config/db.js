// config/db.js

import pkg from 'pg';
const { Pool } = pkg;
import dotenv from 'dotenv';

dotenv.config();

// Create a new Pool instance
const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

// Function to connect and check database status
const connectDB = async () => {
  try {
    await pool.connect();
    console.log('🎉 PostgreSQL connected successfully!');
  } catch (error) {
    console.error('❌ Error connecting to PostgreSQL:', error.message);
    process.exit(1);
  }
};

// Function to run a query (to be used by the model/controller)
const query = (text, params) => pool.query(text, params);

export { connectDB, query };