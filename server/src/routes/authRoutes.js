import express from 'express';
import { register, login, completeProfile, getProfile } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.patch('/complete-profile', protect, completeProfile);
router.get('/profile', protect, getProfile);

export default router;