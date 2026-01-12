import mongoose from 'mongoose';

const policySchema = new mongoose.Schema({
  phase: { 
    type: String, 
    enum: ['Planned', 'Phase 1', 'Phase 2', 'Add-Drop', 'Closed'], 
    default: 'Planned' 
  },
  isRegistrationOpen: { type: Boolean, default: false },
  maxCreditsPerStudent: { type: Number, default: 18 },
  semesterName: { type: String, default: 'Fall 2025' }
}, { timestamps: true });

const RegistrationPolicy = mongoose.model('RegistrationPolicy', policySchema);
export default RegistrationPolicy;