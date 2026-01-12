  import express from 'express';
  import User from '../models/User.js';
  import { 
    updatePolicy, 
    reviewCourse, 
    getAdminCourseView, 
    getPolicy,
    getInstitutionalStats,
    getAuditLogs,
    getPendingCourses
  } from '../controllers/authorityController.js';
  import { protect, authorize } from '../middleware/authMiddleware.js';

  const router = express.Router();

  // Apply global protection to all authority endpoints
  router.use(protect);
  router.use(authorize('College Authority'));

  // Clean route definitions
  router.get('/courses-all', getAdminCourseView);
  router.patch('/course-review', reviewCourse);
  router.get('/policy', getPolicy); 
  router.patch('/policy', updatePolicy);
  router.get('/logs', getAuditLogs);
  router.get('/stats', getInstitutionalStats); 
  router.get('/pending-courses', getPendingCourses);
  // Get all Students and Instructors for the current Authority's college
  router.get('/institution-users', async (req, res) => {
    try {
      // We use a case-insensitive regex with trim for the college name to be safe
      const authorityCollege = req.user.collegeName.trim();
      
      const users = await User.find({ 
        collegeName: { $regex: new RegExp(`^${authorityCollege}\\s*$`, 'i') },
        role: 'Instructor' 
      }).select('-password').sort({ createdAt: -1 });

      res.json(users);
    } catch (err) {
      res.status(500).json({ message: "Server Error: " + err.message });
    }
  });

  // Patch for approving the instructor
  router.patch('/approve-user/:id', async (req, res) => {
    try {
      const userToApprove = await User.findById(req.params.id);

      if (!userToApprove) {
        return res.status(404).json({ message: "User not found" });
      }

      // ROBUST CHECK: Trim both strings and compare case-insensitively
      const instructorCollege = userToApprove.collegeName.trim().toLowerCase();
      const authorityCollege = req.user.collegeName.trim().toLowerCase();

      if (instructorCollege !== authorityCollege) {
        return res.status(403).json({ 
          message: `Unauthorized: Institution mismatch. Instructor is from [${userToApprove.collegeName}] but you are [${req.user.collegeName}]` 
        });
      }

      userToApprove.isApproved = true;
      await userToApprove.save();
      
      res.json({ message: "Instructor Approved Successfully" });
    } catch (err) {
      console.error("Approval Error:", err);
      res.status(500).json({ message: "Approval failed: " + err.message });
    }
  });

  export default router;