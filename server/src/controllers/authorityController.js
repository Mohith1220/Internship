import RegistrationPolicy from '../models/RegistrationPolicy.js'; // Check this path!
import Course from '../models/Course.js';
import AuditLog from '../models/AuditLog.js';
import Enrollment from '../models/Enrollment.js';

// Update Registration Phase (Heart of the System)
export const updatePolicy = async (req, res) => {
  try {
    const { phase, isRegistrationOpen, maxCreditsPerStudent } = req.body;
    
    // Find the latest policy or create one
    let policy = await RegistrationPolicy.findOne().sort({ createdAt: -1 });
    
    if (!policy) {
      policy = new RegistrationPolicy(req.body);
    } else {
      policy.phase = phase || policy.phase;
      policy.isRegistrationOpen = isRegistrationOpen !== undefined ? isRegistrationOpen : policy.isRegistrationOpen;
      policy.maxCreditsPerStudent = maxCreditsPerStudent || policy.maxCreditsPerStudent;
    }

    await policy.save();

    // Log policy change for Legal & Operational Traceability
    await AuditLog.create({
      action: 'POLICY_CHANGE',
      performedBy: req.user.id,
      details: { newPhase: policy.phase, isOpen: policy.isRegistrationOpen }
    });

    res.status(200).json({ message: "Policy updated", policy });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Approve or Reject Instructor Submissions
export const reviewCourse = async (req, res) => {
  try {
    const { courseId, status } = req.body; // status: 'Published' or 'Draft' (Rejected)

    const course = await Course.findByIdAndUpdate(
      courseId, 
      { status }, 
      { new: true }
    );

    await AuditLog.create({
      action: 'COURSE_REVIEWED',
      performedBy: req.user.id,
      targetId: courseId,
      details: { newStatus: status }
    });

    res.status(200).json({ message: `Course ${status}`, course });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAdminCourseView = async (req, res) => {
  try {
    // Authority needs to see EVERYTHING, especially Drafts
    const courses = await Course.find().populate('instructor', 'name');
    res.status(200).json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPolicy = async (req, res) => {
  try {
    // Attempt to find the most recent policy
    let policy = await RegistrationPolicy.findOne().sort({ createdAt: -1 });

    // If no policy exists in DB yet, create the default one immediately
    if (!policy) {
      console.log("No policy found, initializing default institutional rules...");
      policy = await RegistrationPolicy.create({
        phase: 'Planned',
        isRegistrationOpen: false,
        maxCreditsPerStudent: 18,
        semesterName: 'Fall 2025'
      });
    }

    res.status(200).json({ policy });
  } catch (error) {
    console.error("Policy Fetch Error:", error);
    res.status(500).json({ message: "Internal Server Error: Check RegistrationPolicy Model" });
  }
};

export const getAuditLogs = async (req, res) => {
  try {
    // Fetch logs and populate the user's name and role for transparency
    const logs = await AuditLog.find()
      .populate('performedBy', 'name role')
      .sort({ timestamp: -1 }); // Newest logs first

    res.status(200).json(logs);
  } catch (error) {
    console.error("Audit Log Fetch Error:", error);
    res.status(500).json({ message: "Internal Server Error while fetching logs" });
  }
};

export const getInstitutionalStats = async (req, res) => {
  try {
    // Parallel fetching for speed and reliability
    const [totalEnrollments, courses, activePolicy] = await Promise.all([
      Enrollment.countDocuments({ status: 'Enrolled' }).catch(() => 0),
      Course.find({}).catch(() => []),
      RegistrationPolicy.findOne({ isRegistrationOpen: true }).sort({ createdAt: -1 }).catch(() => null)
    ]);

    // Calculate bottlenecks: Courses that are at or over capacity
    const bottlenecks = courses.reduce((acc, course) => {
      if (course.enrolledCount >= (course.capacity || 0) && course.capacity > 0) {
        return acc + 1;
      }
      return acc;
    }, 0);

    res.status(200).json({
      totalEnrollments: totalEnrollments || 0,
      bottlenecks: bottlenecks || 0,
      policy: {
        isRegistrationOpen: activePolicy ? activePolicy.isRegistrationOpen : false,
        phase: activePolicy ? activePolicy.phase : "No Active Phase"
      }
    });
  } catch (error) {
    console.error("DETAILED SERVER ERROR:", error); 
    res.status(500).json({ message: "Internal Server Error in Dashboard Stats" });
  }
};

export const getMyDepartmentUsers = async (req, res) => {
  try {
    // Only fetch users from the SAME college as the logged-in Authority
    const users = await User.find({ 
      collegeName: req.user.collegeName,
      role: { $in: ['Student', 'Instructor'] }
    });
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Error fetching department users" });
  }
};

export const approveUser = async (req, res) => {
  const { userId } = req.params;
  const userToApprove = await User.findById(userId);
  
  // Security Check: Is this user actually in the Authority's college?
  if (userToApprove.collegeName !== req.user.collegeName) {
    return res.status(403).json({ message: "Unauthorized: User belongs to another college" });
  }

  userToApprove.isApproved = true;
  await userToApprove.save();
  res.status(200).json({ message: "User approved for your institution" });
};

export const getMyInstitutionUsers = async (req, res) => {
  try {
    // Discovery: Filter by the collegeName attached to the Authority's token
    const users = await User.find({ 
      collegeName: req.user.collegeName,
      role: { $in: ['Student', 'Instructor'] }
    }).select('-password');

    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch institutional users" });
  }
};

// Approve a Student or Instructor within the Authority's college
export const approveInstitutionUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await User.findById(userId);

    if (!user || user.collegeName !== req.user.collegeName) {
      return res.status(403).json({ message: "Unauthorized: User belongs to another institution" });
    }

    user.isApproved = true;
    await user.save();
    res.status(200).json({ message: `User ${user.name} approved.` });
  } catch (error) {
    res.status(500).json({ message: "Approval process failed" });
  }
};

export const getPendingCourses = async (req, res) => {
  try {
    // 1. Trim whitespace from the authority's college name
    const authorityCollege = req.user.collegeName.trim();

    // 2. Use a case-insensitive regex ('i' flag) to match the college
    const courses = await Course.find({ 
      collegeName: { $regex: new RegExp(`^${authorityCollege}$`, 'i') }, 
      status: 'Draft' 
    }).populate('instructor', 'name department');

    res.status(200).json(courses);
  } catch (error) {
    console.error("Fetch Pending Courses Error:", error);
    res.status(500).json({ message: "Error fetching institutional drafts" });
  }
};