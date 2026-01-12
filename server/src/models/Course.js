import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  code: { type: String, required: true },
  credits: { type: Number, required: true },
  schedule: {
    day: { type: String },
    slot: { type: String }
  },
  instructor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  collegeName: { type: String, required: true }, 
  department: { type: String, required: true },
  status: { type: String, enum: ['Draft', 'Published'], default: 'Draft' },

  // --- MEDIA FIELDS (Cloudinary) ---
  // Stores the public_id to allow the instructor to delete/replace files later
  cloudinary_public_id: { type: String }, 
  videoUrl: { type: String }, // The secure URL for streaming
  thumbnailUrl: { type: String },

  // --- AI FIELDS (Hugging Face) ---
  // Stores the AI's analysis for the Authority to see during review
  ai_metadata: {
    difficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'] },
    key_concepts: [String],
    suggested_summary: String,
    safety_score: Number // 0 to 1 score indicating academic relevance
  },

  capacity: { type: Number, default: 30 },
  enrolledCount: { type: Number, default: 0 }
}, { timestamps: true });

const Course = mongoose.model('Course', courseSchema);
export default Course;
