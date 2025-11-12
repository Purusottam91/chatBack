// controllers/userController.js

import bcrypt from 'bcryptjs';
import { getUserByEmail, createUser } from '../models/userModel.js';

// --- REGISTER USER ---
export const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Please enter all fields.' });
  }

  try {
    // 1. Check if user already exists
    const userExists = await getUserByEmail(email);
    if (userExists) {
      return res.status(400).json({ message: 'User already exists.' });
    }

    // 2. Hash password
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // 3. Create user in DB
    const newUser = await createUser({ name, email, passwordHash });

    res.status(201).json({
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      message: 'User registered successfully',
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error during registration.' });
  }
};

// --- LOGIN USER ---
export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    // 1. Check if user exists
    const user = await getUserByEmail(email);
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    // 2. Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    // 3. Success: Send user data (excluding the password hash)
    res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      message: 'Login successful.',
      // You would typically generate a JWT token here
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error during login.' });
  }
};
