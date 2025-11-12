// models/userModel.js

import { query } from "../config/db.js";

// Function to create the 'users' table if it doesn't exist
const createUsersTable = async () => {
  const createTableQuery = `
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(100) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    );
  `;
  try {
    await query(createTableQuery);
    console.log("✅ Users table ensured.");
  } catch (error) {
    console.error("❌ Error creating users table:", error.message);
  }
};

// Get a user by email for login/checks
const getUserByEmail = async (email) => {
  const text = 'SELECT * FROM users WHERE email = $1';
  const { rows } = await query(text, [email]);
  return rows[0];
};

// Create a new user
const createUser = async ({ name, email, passwordHash }) => {
  const text = 'INSERT INTO users(name, email, password) VALUES($1, $2, $3) RETURNING id, name, email';
  const { rows } = await query(text, [name, email, passwordHash]);
  return rows[0];
};

export { createUsersTable, getUserByEmail, createUser };