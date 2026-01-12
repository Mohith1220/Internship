import mongoose from 'mongoose';

const auditLogSchema = new mongoose.Schema({
  action: { type: String, required: true }, 
  performedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  targetId: { type: mongoose.Schema.Types.ObjectId }, 
  details: { type: Object },
  timestamp: { type: Date, default: Date.now }, // The frontend depends on this field
  ipAddress: { type: String }
});

const AuditLog = mongoose.model('AuditLog', auditLogSchema);
export default AuditLog;