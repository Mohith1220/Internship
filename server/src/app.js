import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import courseRoutes from './routes/courseRoutes.js';
import enrollmentRoutes from './routes/enrollmentRoutes.js';
import authorityRoutes from './routes/authorityRoutes.js';
import instructorRoutes from './routes/instructorRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import progressRoutes from './routes/progressRoutes.js';

dotenv.config();

const app = express();

// --- Middleware ---

app.use(helmet()); app.use(cors({
  origin: ["https://edu-sync-swart.vercel.app"], 
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json()); 
// Logs requests for auditability and governance [cite: 20]
app.use(morgan('dev')); 

// --- Basic Health Check ---
app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'Platform is healthy', 
    role: 'System Admin',
    timestamp: new Date().toISOString()
  });
});

app.get('/', (req, res) => res.send('API is running...'));

app.use('/api/auth', authRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/enrollments', enrollmentRoutes);
app.use('/api/authority', authorityRoutes);
app.use('/api/instructor', instructorRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/progress', progressRoutes);

export default app;
