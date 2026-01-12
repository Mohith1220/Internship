import Course from '../models/Course.js';
import AuditLog from '../models/AuditLog.js';
import Enrollment from '../models/Enrollment.js'; // Ensure this is imported for getCourseContent
import { analyzeCourseContent } from '../utils/aiAnalyzer.js';

export const getAllCourses = async (req, res) => {
  try {
    let query = { status: 'Published' };

    // Strict Departmental Isolation: Students only see their own department
    if (req.user.role === 'Student') {
      query.collegeName = req.user.collegeName;
      query.department = req.user.department;
    }

    const courses = await Course.find(query).populate('instructor', 'name');
    res.status(200).json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createCourse = async (req, res) => {
  try {
    const { title, code, credits, videoUrl, cloudinary_public_id, description, schedule } = req.body;

    const aiData = await analyzeCourseContent(description);

    const newCourse = await Course.create({
      title,
      code,
      credits,
      videoUrl, 
      cloudinary_public_id,
      schedule, 
      instructor: req.user.id,
      collegeName: req.user.collegeName.trim(),
      department: req.user.department, // Inherits instructor's department
      status: 'Draft',
      ai_metadata: {
        difficulty: aiData.difficulty,
        key_concepts: aiData.key_concepts,
        suggested_summary: aiData.summary
      }
    });

    res.status(201).json(newCourse);
  } catch (error) {
    res.status(500).json({ message: "Failed to create course" });
  }
};

export const getStudentCatalog = async (req, res) => {
  try {
    // Only fetch courses that are Published AND belong to the student's college
    const courses = await Course.find({ 
      collegeName: req.user.collegeName, 
      status: 'Published' 
    }).populate('instructor', 'name');

    res.status(200).json(courses);
  } catch (error) {
    res.status(500).json({ message: "Failed to load institution catalog" });
  }
};

export const getCourseContent = async (req, res) => {
    try {
      const isEnrolled = await Enrollment.findOne({ student: req.user.id, course: req.params.id, status: 'Enrolled' });
      if (!isEnrolled) return res.status(403).json({ message: "Access Denied: Not Enrolled" });

      const course = await Course.findById(req.params.id).select('title videoUrl ai_metadata');
      res.json(course);
    } catch (error) {
      res.status(500).json({ message: "Error fetching content" });
    }
};