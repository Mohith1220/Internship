import RegistrationPolicy from '../models/RegistrationPolicy.js';
import Enrollment from '../models/Enrollment.js';
import Course from '../models/Course.js';

export const validateEnrollment = async (studentId, courseId) => {
  // 1. Fetch the Active Policy
  const policy = await RegistrationPolicy.findOne({ isRegistrationOpen: true });
  if (!policy) throw new Error("Registration is currently closed by the College Authority."); 

  // 2. Check Course Existence and Capacity
  const course = await Course.findById(courseId);
  if (!course || course.status !== 'Published') throw new Error("This course is not currently open for enrollment.");

  // 3. Credit Limit Validation
  const studentEnrollments = await Enrollment.find({ student: studentId, status: 'Enrolled' }).populate('course');
  
  // Safety check: Filter out any corrupted enrollment records where course data is missing
  const activeEnrollments = studentEnrollments.filter(enr => enr.course != null);
  
  const totalCredits = activeEnrollments.reduce((sum, enr) => sum + (enr.course.credits || 0), 0);
  
  if (totalCredits + course.credits > policy.maxCreditsPerStudent) {
    throw new Error(`Credit limit exceeded. Your current credits: ${totalCredits}. Max allowed: ${policy.maxCreditsPerStudent}`); 
  }

  // 4. Schedule Conflict Detection
  // Compares day and slot of the new course against all currently enrolled courses
  const hasConflict = activeEnrollments.some(enr => 
    enr.course.schedule?.day === course.schedule?.day && 
    enr.course.schedule?.slot === course.schedule?.slot
  );
  
  if (hasConflict) {
    throw new Error("Schedule conflict: You already have a class at this time."); 
  }

  // 5. Check if already enrolled or on waitlist (Duplicate Check)
  const existing = await Enrollment.findOne({ student: studentId, course: courseId });
  if (existing) {
    if (existing.status === 'Enrolled') throw new Error("You are already enrolled in this course.");
    if (existing.status === 'Waitlisted') throw new Error("You are already in the waitlist for this course.");
  }

  // 6. Capacity Check: Determine Result (Success or Waitlist)
  if (course.enrolledCount >= course.capacity) {
    return { status: 'Waitlist', message: "The course is at full capacity. You will be added to the waitlist." }; 
  }

  return { status: 'Success', message: "Eligible for enrollment." }; 
};