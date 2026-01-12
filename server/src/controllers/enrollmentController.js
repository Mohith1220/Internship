import Enrollment from '../models/Enrollment.js';
import Course from '../models/Course.js';
import AuditLog from '../models/AuditLog.js';
import Progress from '../models/Progress.js';
import { validateEnrollment } from '../utils/policyEngine.js';

export const enrollInCourse = async (req, res) => {
  try {
    const { courseId } = req.body;
    const studentId = req.user.id;

    // Run Policy Engine Check
    const validation = await validateEnrollment(studentId, courseId); 

    if (validation.status === 'Waitlist') {
      // Logic for Waitlist Engine (FIFO)
      const waitlistPos = await Enrollment.countDocuments({ course: courseId, status: 'Waitlisted' }) + 1;
      const enrollment = await Enrollment.create({ 
        student: studentId, 
        course: courseId, 
        status: 'Waitlisted',
        waitlistPosition: waitlistPos 
      });
      return res.status(200).json({ message: validation.message, enrollment }); 
    }

    // Perform Enrollment Transaction
    const enrollment = await Enrollment.create({ student: studentId, course: courseId });
    await Course.findByIdAndUpdate(courseId, { $inc: { enrolledCount: 1 } });

    // Accountability: Log the successful action
    await AuditLog.create({
      action: 'ENROLL_SUCCESS',
      performedBy: studentId,
      targetId: courseId
    }); 

    res.status(201).json({ message: "Enrolled successfully", enrollment });
  } catch (error) {
    // Log the failure reason for the Action History page
    await AuditLog.create({
      action: 'ENROLL_FAILURE',
      performedBy: req.user.id,
      targetId: req.body.courseId,
      details: { reason: error.message }
    }); 

    res.status(400).json({ message: error.message });
  }
};

export const getStudentEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ student: req.user.id })
      .populate('course')
      .sort({ createdAt: -1 });

    // Logic: Map through enrollments and attach completion status from Progress model
    const enrollmentsWithProgress = await Promise.all(enrollments.map(async (enr) => {
      const progress = await Progress.findOne({ 
        student: req.user.id, 
        course: enr.course?._id 
      });
      
      return {
        ...enr._doc,
        videoCompleted: progress ? progress.videoCompleted : false
      };
    }));
      
    res.status(200).json(enrollmentsWithProgress);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch enrollment history" });
  }
};

export const getMySchedule = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ 
      student: req.user.id, 
      status: 'Enrolled' 
    }).populate('course');

    const schedule = enrollments
      .filter(enr => enr.course != null)
      .map(enr => {
        // Map long day names to short day names for the frontend grid
        const dayMap = {
          'Monday': 'Mon',
          'Tuesday': 'Tue',
          'Wednesday': 'Wed',
          'Thursday': 'Thu',
          'Friday': 'Fri',
          'Saturday': 'Sat',
          'Sunday': 'Sun'
        };

        const rawDay = enr.course.schedule?.day || 'Mon';
        const formattedDay = dayMap[rawDay] || rawDay;

        return {
          _id: enr.course._id,
          title: enr.course.title,
          code: enr.course.code,
          credits: enr.course.credits,
          schedule: {
            day: formattedDay, // Ensuring it matches 'Mon', 'Tue', etc.
            slot: enr.course.schedule?.slot || 'TBD'
          }
        };
      });

    res.status(200).json(schedule);
  } catch (error) {
    console.error("Schedule Fetch Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const getStudentHistory = async (req, res) => {
  try {
    // Discovery: Find all logs where the student was the actor
    const logs = await AuditLog.find({ performedBy: req.user.id })
      .sort({ timestamp: -1 }); // Newest first

    res.status(200).json(logs);
  } catch (error) {
    console.error("History Fetch Error:", error);
    res.status(500).json({ message: "Failed to retrieve action history" });
  }
};

export const getInstructorMonitor = async (req, res) => {
  try {
    // 1. Find all courses created by THIS instructor
    const myCourses = await Course.find({ instructor: req.user.id });
    const myCourseIds = myCourses.map(c => c._id);

    // 2. Find enrollments for ONLY those courses
    const enrollments = await Enrollment.find({ 
      course: { $in: myCourseIds },
      status: 'Enrolled' 
    })
    .populate('student', 'name email') // Get student details
    .populate('course', 'title code');  // Get course details

    res.status(200).json(enrollments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getInstructorWaitlists = async (req, res) => {
  try {
    // 1. Find all courses owned by this instructor
    const myCourses = await Course.find({ instructor: req.user.id });
    const courseIds = myCourses.map(c => c._id);

    // 2. Find enrollments with status 'Waitlisted' for those courses
    const waitlists = await Enrollment.find({ 
      course: { $in: courseIds }, 
      status: 'Waitlisted' 
    })
    .populate('student', 'name email')
    .populate('course', 'title code capacity enrolledCount')
    .sort({ waitlistPosition: 1 }); // FIFO ordering

    res.status(200).json(waitlists);
  } catch (error) {
    res.status(500).json({ message: "Failed to load waitlist data" });
  }
};

export const registerForCourse = async (req, res) => {
  try {
    const { courseId } = req.body;
    const studentId = req.user.id;

    const targetCourse = await Course.findById(courseId);
    if (!targetCourse) return res.status(404).json({ message: "Course not found" });

    // 1. Departmental Gatekeeper
    if (targetCourse.department !== req.user.department) {
      // LOG FAILURE
      await AuditLog.create({
        action: 'ENROLL_FAILURE',
        performedBy: studentId,
        targetId: courseId,
        details: { reason: `Department Mismatch: ${targetCourse.department}` }
      });
      return res.status(403).json({ message: `Academic Restriction: This course belongs to ${targetCourse.department}.` });
    }

    // 2. Conflict Logic
    const myEnrollments = await Enrollment.find({ student: studentId, status: 'Enrolled' }).populate('course');
    const hasConflict = myEnrollments.some(enr => {
      if (enr.course?.schedule?.day && targetCourse.schedule?.day) {
        return enr.course.schedule.day === targetCourse.schedule.day && 
               enr.course.schedule.slot === targetCourse.schedule.slot;
      }
      return false;
    });

    if (hasConflict) {
      // LOG FAILURE
      await AuditLog.create({
        action: 'ENROLL_FAILURE',
        performedBy: studentId,
        targetId: courseId,
        details: { reason: "Schedule Conflict" }
      });
      return res.status(400).json({ message: "Schedule conflict: You already have a class at this time." });
    }

    // 3. Finalize Enrollment
    const newEnrollment = await Enrollment.create({
      student: studentId,
      course: courseId,
      status: 'Enrolled',
      enrolledAt: new Date()
    });

    targetCourse.enrolledCount += 1;
    await targetCourse.save();

    // LOG SUCCESS
    await AuditLog.create({
      action: 'ENROLL_SUCCESS',
      performedBy: studentId,
      targetId: courseId,
      details: { courseName: targetCourse.title }
    });

    res.status(201).json({ message: `Successfully enrolled in ${targetCourse.title}`, enrollment: newEnrollment });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};