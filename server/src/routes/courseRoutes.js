import express from 'express';
import { createCourse, getAllCourses, getCourseContent } from '../controllers/courseController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

// Students and others can view courses [cite: 58]
router.get('/', protect, getAllCourses);
router.get('/content/:id', protect, getCourseContent);
// Only Instructors can create courses [cite: 112, 120]
router.post('/create', protect, authorize('Instructor'), createCourse);

export default router;