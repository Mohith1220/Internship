import express from 'express';
import { protect, authorize } from '../middleware/authMiddleware.js';
import User from '../models/User.js';

const router = express.Router();

// Middleware: Only the System Admin can reach these endpoints
router.use(protect);
router.use(authorize('System Admin'));

// 1. Fetch ALL users across all colleges for the Directory
router.get('/all-users', async (req, res) => {
  try {
    // Filter at the database level to only get College Authorities
    const users = await User.find({ role: 'College Authority' }).select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Registry fetch failed" });
  }
});

// 2. Fetch only unverified College Authorities
router.get('/pending-authorities', async (req, res) => {
  const pending = await User.find({ role: 'College Authority', isApproved: false });
  res.json(pending);
});

// 3. Global Approval Action
router.patch('/approve-user/:id', async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.params.id, { isApproved: true });
    res.json({ message: "User identity verified and access granted." });
  } catch (error) {
    res.status(500).json({ message: "Approval failed" });
  }
});

export default router;