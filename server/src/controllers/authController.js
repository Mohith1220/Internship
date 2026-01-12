import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const register = async (req, res) => {
  try {
    // 1. EXTRACT DATA FIRST
    const { name, email, password, role, collegeName, department } = req.body;

    // 2. Now you can use 'email' to check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // 3. Create User
    const user = await User.create({
      name,
      email,
      password,
      role,
      collegeName: collegeName ? collegeName.trim() : "", 
      department: department ? department.trim() : "",
      isApproved: false
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        collegeName: user.collegeName,
        message: "Registration successful. Pending approval."
      });
    }
  } catch (error) {
    console.error("Register Error:", error);
    res.status(500).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid Credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password).catch(() => false);
    const isPlainTextMatch = password === user.password;

    if (!isMatch && !isPlainTextMatch) {
      return res.status(400).json({ message: "Invalid Credentials" });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });

    // FIX: Include isApproved in the response so the frontend knows the status
    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        role: user.role,
        collegeName: user.collegeName,
        isApproved: user.isApproved, // <--- ADD THIS LINE
        profileComplete: user.profileComplete || false
      }
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error during login" });
  }
};

export const completeProfile = async (req, res) => {
  try {
    const { details } = req.body;
    
    // Logic: Find the user and merge the new onboarding metadata into the details field
    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      { $set: { details: details, profileComplete: true } },
      { new: true }
    ).select('-password');

    res.status(200).json({ 
      message: "Identity finalized.", 
      result: updatedUser 
    });
  } catch (error) {
    res.status(500).json({ message: "Internal verification error during profile completion." });
  }
};

// server/src/controllers/authController.js

export const getProfile = async (req, res) => {
  try {
    // Discovery: Find the user by ID provided by the token
    const user = await User.findById(req.user.id).select('-password');
    
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: "Server error fetching profile" });
  }
};