import AuditLog from '../models/AuditLog.js';

export const getSystemLogs = async (req, res) => {
  try {
    const logs = await AuditLog.find()
      .populate('performedBy', 'name email role')
      .sort({ timestamp: -1 })
      .limit(100);
      
    res.status(200).json(logs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};