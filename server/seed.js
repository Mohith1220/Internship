import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './src/models/User.js';
import Course from './src/models/Course.js';
import RegistrationPolicy from './src/models/RegistrationPolicy.js';
import bcrypt from 'bcryptjs';

dotenv.config();

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB for seeding...");

    // 1. Clear existing data to avoid duplicates
    await User.deleteMany({});
    await Course.deleteMany({});
    await RegistrationPolicy.deleteMany({});

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);

    // 2. Create Global System Admin (The Gatekeeper)
    const systemAdmin = await User.create({
      name: 'System Root',
      email: 'a@s.com',
      password: hashedPassword,
      role: 'System Admin',
      collegeName: 'System Infrastructure',
      isApproved: true // System Admin is always pre-approved
    });

    // 3. Create a College Authority for a specific institution
    const collegeAuthority = await User.create({
      name: 'Dr. Sarah Smith',
      email: 'a@p',
      password: hashedPassword,
      role: 'College Authority',
      collegeName: 'PES University', // Multi-tenant ID
      department: 'Administration',
      isApproved: true 
    });

    // 4. Create an Instructor
    const instructor = await User.create({
      name: 'Prof. Alan Turing',
      email: 'i@p',
      password: hashedPassword,
      role: 'Instructor',
      collegeName: 'PES University',
      department: 'CSE',
      isApproved: true
    });

    // 5. Create a Sample Course for that College
    const sampleCourse = await Course.create({
      title: 'Advanced Data Structures',
      code: 'CS301',
      credits: 4,
      instructor: instructor._id,
      collegeName: 'PES University', // Isolated to PES
      department: 'CSE',
      capacity: 60,
      enrolledCount: 0,
      status: 'Published'
    });

    // 6. Create Initial Policy for the College
    await RegistrationPolicy.create({
      collegeName: 'PES University',
      phase: 'Phase 2',
      isRegistrationOpen: true,
      maxCreditsPerStudent: 18,
      semesterName: 'Fall 2025'
    });

    console.log(`
    ✅ Seeding Complete!
    ---------------------------------
    SYSTEM ADMIN: a@s.com / admin123
    AUTHORITY:    a@p / admin123
    INSTRUCTOR:   i@p / admin123
    ---------------------------------
    `);
    
    process.exit();
  } catch (error) {
    console.error("Seeding Error:", error);
    process.exit(1);
  }
};

seedDatabase();