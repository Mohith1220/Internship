import mongoose from 'mongoose';

const enrollmentSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  status: { 
    type: String, 
    enum: ['Enrolled', 'Waitlisted', 'Dropped'], 
    default: 'Enrolled' 
  },
  waitlistPosition: { type: Number, default: 0 }, // For FIFO-based auto-promotion
  enrolledAt: { type: Date, default: Date.now }
}, { timestamps: true });

// Ensure a student cannot have two active enrollment records for the same course
enrollmentSchema.index({ student: 1, course: 1 }, { unique: true });

export default mongoose.model('Enrollment', enrollmentSchema);