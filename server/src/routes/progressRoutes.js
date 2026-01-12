// server/src/routes/progressRoutes.js
import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import Progress from '../models/Progress.js';

const router = express.Router();

router.post('/complete-video', protect, async (req, res) => {
  try {
    const { courseId } = req.body;
    
    // Logic: Find the progress record or create a new one
    const progress = await Progress.findOneAndUpdate(
      { student: req.user.id, course: courseId },
      { 
        videoCompleted: true, 
        lastAccessed: Date.now() 
      },
      { upsert: true, new: true }
    );
    
    res.status(200).json({ 
      message: "Academic milestone recorded.", 
      progress 
    });
  } catch (error) {
    res.status(500).json({ message: "Progress synchronization failed" });
  }
});

export default router;