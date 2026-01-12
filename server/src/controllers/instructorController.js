import Course from '../models/Course.js';
import Enrollment from '../models/Enrollment.js';
import User from '../models/User.js';

export const getInstructorDashboardData = async (req, res) => {
  try {
    const { collegeName, department, _id } = req.user;

    // 1. Fetch Instructor's own courses
    const myCourses = await Course.find({ instructor: _id });

    // 2. Total Students in Department (Isolating by Dept)
    const totalDeptStudents = await User.countDocuments({ 
      collegeName, 
      department, 
      role: 'Student' 
    });

    // 3. Pending Approvals in Dept (Instructor's specific duty)
    const pendingApprovals = await User.countDocuments({
      collegeName,
      department,
      role: 'Student',
      isApproved: false
    });

    // 4. Enrollment Stats for Instructor's courses
    const totalEnrollments = myCourses.reduce((acc, c) => acc + c.enrolledCount, 0);
    const totalCapacity = myCourses.reduce((acc, c) => acc + c.capacity, 0);

    res.status(200).json({
      myCourses,
      stats: {
        totalDeptStudents,
        pendingApprovals,
        totalEnrollments,
        occupancyRate: totalCapacity > 0 ? Math.round((totalEnrollments / totalCapacity) * 100) : 0
      }
    });
  } catch (error) {
    res.status(500).json({ message: "Dashboard sync failed" });
  }
};

// Fetch students belonging to the Instructor's College AND Department
export const getMyDeptStudents = async (req, res) => {
  try {
    const students = await User.find({
      collegeName: req.user.collegeName,
      department: req.user.department,
      role: 'Student',
      isApproved: false
    }).select('-password').sort({ createdAt: -1 });

    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch department students" });
  }
};

// Approve a student within the same department
export const approveDeptStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const student = await User.findById(id);

    if (!student) return res.status(404).json({ message: "Student not found" });

    // Security Gate: Ensure same College and same Department
    if (student.collegeName !== req.user.collegeName || student.department !== req.user.department) {
      return res.status(403).json({ message: "Unauthorized: Student belongs to another department/college" });
    }

    student.isApproved = true;
    await student.save();

    res.status(200).json({ message: `Student ${student.name} approved.` });
  } catch (error) {
    res.status(500).json({ message: "Approval failed" });
  }
};

export const getCourseAnalytics = async (req, res) => {
  try {
    const { collegeName, department } = req.user;

    // 1. Fetch all department courses to calculate utilization
    const deptCourses = await Course.find({ collegeName, department });
    
    const totalEnrolled = deptCourses.reduce((acc, c) => acc + c.enrolledCount, 0);
    const totalCapacity = deptCourses.reduce((acc, c) => acc + (c.capacity || 0), 0);
    const utilization = totalCapacity > 0 ? ((totalEnrolled / totalCapacity) * 100).toFixed(1) : 0;

    // 2. Calculate Drop Rate (Students who changed status to 'Dropped')
    const totalRecords = await Enrollment.countDocuments({ 
       course: { $in: deptCourses.map(c => c._id) } 
    });
    const droppedRecords = await Enrollment.countDocuments({ 
       course: { $in: deptCourses.map(c => c._id) },
       status: 'Dropped' 
    });
    const dropRate = totalRecords > 0 ? ((droppedRecords / totalRecords) * 100).toFixed(1) : 0;

    // 3. Demand Curve: Ratio of waitlisted students vs total capacity
    const waitlistedCount = await Enrollment.countDocuments({
      course: { $in: deptCourses.map(c => c._id) },
      status: 'Waitlisted'
    });
    const demandRatio = totalCapacity > 0 ? waitlistedCount / totalCapacity : 0;
    const demandCurve = demandRatio > 0.5 ? 'Critical' : demandRatio > 0.2 ? 'High' : 'Stable';

    // 4. Enrollment Velocity Data (Daily counts for the last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    
    const velocityData = await Enrollment.aggregate([
      { $match: { 
          course: { $in: deptCourses.map(c => c._id) }, 
          enrolledAt: { $gte: sevenDaysAgo } 
      }},
      { $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$enrolledAt" } },
          count: { $sum: 1 }
      }},
      { $sort: { "_id": 1 } }
    ]);

    res.status(200).json({
      demandCurve,
      dropRate: `${dropRate}%`,
      utilization: `${utilization}%`,
      velocityData
    });
  } catch (error) {
    res.status(500).json({ message: "Analytics synchronization failed" });
  }
};