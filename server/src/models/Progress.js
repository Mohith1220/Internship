import mongoose from 'mongoose';

const progressSchema = new mongoose.Schema({
  student: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  course: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Course', 
    required: true 
  },
  // Tracks if the student has finished the course video
  videoCompleted: { type: Boolean, default: false },
  
  // Could be expanded later for multiple lessons/quizzes
  watchTimeSeconds: { type: Number, default: 0 },
  
  lastAccessed: { type: Date, default: Date.now }
}, { timestamps: true });

// Ensure a student only has one progress record per course
progressSchema.index({ student: 1, course: 1 }, { unique: true });

const Progress = mongoose.model('Progress', progressSchema);
export default Progress;