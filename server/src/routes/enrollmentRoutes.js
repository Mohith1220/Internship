import express from 'express';
import { 
  registerForCourse, // Using the updated logic with dept check
  getMySchedule, 
  getStudentEnrollments,
  getStudentHistory,
  getInstructorMonitor,
  getInstructorWaitlists
} from '../controllers/enrollmentController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();
router.use(protect);

// Student Endpoints
router.get('/my-enrollments', authorize('Student'), getStudentEnrollments);
router.get('/my-schedule', authorize('Student'), getMySchedule);
// Ensure both paths point to the logic that includes AuditLog.create
router.post('/register', authorize('Student'), registerForCourse); 
router.post('/enroll', authorize('Student'), registerForCourse); // Cleaned up duplicate
router.get('/my-history', getStudentHistory);

// Instructor Endpoints
router.get('/instructor-monitor', authorize('Instructor'), getInstructorMonitor);
router.get('/instructor-waitlist', authorize('Instructor'), getInstructorWaitlists);

export default router;