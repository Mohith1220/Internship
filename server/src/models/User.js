import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { 
    type: String, 
    enum: ['Student', 'Instructor', 'College Authority', 'System Admin'], 
    required: true 
  },
  collegeName: { type: String, required: true },
  department: { type: String },
  isApproved: { type: Boolean, default: false },
  profileComplete: { type: Boolean, default: false }, // Crucial for redirection logic
  details: {
    usn: String,
    major: String,
    semester: Number,
    designation: String,
    bio: String
  }
}, { timestamps: true });

// MUST BE BEFORE THE MODEL LINE
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

const User = mongoose.model('User', userSchema);
export default User;