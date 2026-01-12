import express from 'express';
import { getMyDeptStudents, approveDeptStudent, getInstructorDashboardData, getCourseAnalytics } from '../controllers/instructorController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);
router.use(authorize('Instructor'));

router.get('/pending-students', getMyDeptStudents);
router.get('/analytics-stats', getCourseAnalytics);
router.patch('/approve-student/:id', approveDeptStudent);
router.get('/dashboard-stats', protect, authorize('Instructor'), getInstructorDashboardData);

export default router;