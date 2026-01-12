import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';

// Layout & Navigation Components
import ProtectedRoute from './components/ProtectedRoute';
import StudentSidebar from './components/StudentSidebar';
import InstructorSidebar from './components/InstructorSidebar';
import AuthoritySidebar from './components/AuthoritySidebar';
import AdminSidebar from './components/AdminSidebar';

// Public & Gatekeeping Pages
import LandingPage from './pages/LandingPage';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Onboarding from './pages/Onboarding';

// Student Modules
import StudentDashboard from './pages/student/StudentDashboard';
import CourseCatalog from './pages/student/CourseCatalog';
import SchedulePlanner from './pages/student/SchedulePlanner';
import MyEnrollments from './pages/student/MyEnrollments';
import Recommendations from './pages/student/Recommendations';
import StudentProfile from './pages/student/StudentProfile';
import CoursePlayer from './pages/student/CoursePlayer';

// Instructor Modules
import InstructorDashboard from './pages/instructor/InstructorDashboard';
import CreateCourse from './pages/instructor/CreateCourse';
import EnrollmentMonitor from './pages/instructor/EnrollmentMonitor';
import CourseAnalytics from './pages/instructor/CourseAnalytics';
import WaitlistView from './pages/instructor/WaitlistView';
import StudentApproval from './pages/instructor/StudentApproval';
import InstructorProfile from './pages/instructor/InstructorProfile';

// Authority Modules
import AuthorityDashboard from './pages/authority/AuthorityDashboard';
import CourseApprovals from './pages/authority/CourseApprovals';
import PolicyManager from './pages/authority/PolicyManager';
import AuditLogs from './pages/authority/AuditLogs';
import AuthorityProfile from './pages/authority/AuthorityProfile';
import InstitutionUsers from './pages/authority/InstitutionUsers';

// Admin Modules
import AdminDashboard from './pages/admin/AdminDashboard';
import PlatformHealth from './pages/admin/PlatformHealth';
import EnvConfig from './pages/admin/EnvConfig';
import UserDirectory from './pages/admin/UserDirectory'; // NEW: Global registry
import AuthorityRequests from './pages/admin/AuthorityRequests';
import Profile from './pages/admin/Profile';

// --- Role-Based Layout Wrappers ---
const StudentLayout = () => (
  <div className="flex h-screen w-full bg-gray-50 overflow-hidden">
    {/* Sidebar stays fixed to the left */}
    <StudentSidebar /> 
    
    {/* Main content takes remaining space and scrolls internally */}
    <main className="flex-1 overflow-y-auto custom-scrollbar">
      <Outlet />
    </main>
  </div>
);

const InstructorLayout = () => (
  <div className="flex bg-gray-50">
    <InstructorSidebar />
    <main className="flex-1 h-screen overflow-y-auto"><Outlet /></main>
  </div>
);

const AuthorityLayout = () => (
  <div className="flex bg-gray-50">
    <AuthoritySidebar />
    <main className="flex-1 h-screen overflow-y-auto"><Outlet /></main>
  </div>
);

const AdminLayout = () => (
  <div className="flex bg-slate-950">
    <AdminSidebar />
    <main className="flex-1 h-screen overflow-y-auto"><Outlet /></main>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* --- PUBLIC ROUTES --- */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        
        {/* --- ONBOARDING GATE --- */}
        <Route element={<ProtectedRoute allowedRoles={['Student', 'Instructor', 'College Authority']} />}>
          <Route path="/onboarding" element={<Onboarding />} />
        </Route>

        {/* --- 🎓 STUDENT PORTAL --- */}
        <Route element={<ProtectedRoute allowedRoles={['Student']} />}>
          <Route element={<StudentLayout />}>
            <Route path="/student/dashboard" element={<StudentDashboard />} />
            <Route path="/student/catalog" element={<CourseCatalog />} />
            <Route path="/student/schedule" element={<SchedulePlanner />} />
            <Route path="/student/course/:id" element={<CoursePlayer />} />
            <Route path="/student/recommendations" element={<Recommendations />} />
            <Route path="/student/enrollments" element={<MyEnrollments />} />
            <Route path="/student/profile" element={<StudentProfile />} />
            <Route path="/student" element={<Navigate to="/student/dashboard" replace />} />
          </Route>
        </Route>

        {/* --- 👨‍🏫 INSTRUCTOR PORTAL --- */}
        <Route element={<ProtectedRoute allowedRoles={['Instructor']} />}>
          <Route element={<InstructorLayout />}>
            <Route path="/instructor/dashboard" element={<InstructorDashboard />} />
            <Route path="/instructor/create-course" element={<CreateCourse />} />
            <Route path="/instructor/monitor" element={<EnrollmentMonitor />} />
            <Route path="/instructor/analytics" element={<CourseAnalytics />} />
            <Route path="/instructor/approvals" element={<StudentApproval />} /> {/* NEW ROUTE */}
            <Route path="/instructor/waitlist" element={<WaitlistView />} />
            <Route path="/instructor/profile" element={<InstructorProfile />} />
            <Route path="/instructor" element={<Navigate to="/instructor/dashboard" replace />} />
          </Route>
        </Route>

        {/* --- ⚖️ AUTHORITY PORTAL (Governance) --- */}
        <Route element={<ProtectedRoute allowedRoles={['College Authority']} />}>
          <Route element={<AuthorityLayout />}>
            <Route path="/authority/dashboard" element={<AuthorityDashboard />} />
            <Route path="/authority/approvals" element={<CourseApprovals />} />
            <Route path="/authority/policy" element={<PolicyManager />} />
            <Route path="/authority/logs" element={<AuditLogs />} />
            <Route path="/authority/profile" element={<AuthorityProfile />} />
            <Route path="/authority/users" element={<InstitutionUsers />} />
            <Route path="/authority" element={<Navigate to="/authority/dashboard" replace />} />
          </Route>
        </Route>

        {/* --- 🛠️ SYSTEM ADMIN PORTAL (Ops) --- */}
        <Route element={<ProtectedRoute allowedRoles={['System Admin']} />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/health" element={<PlatformHealth />} />
            <Route path="/admin/config" element={<EnvConfig />} />
            <Route path="/admin/users" element={<UserDirectory />} /> {/* NEW */}
            <Route path="/admin/authorities" element={<AuthorityRequests />} /> {/* NEW */}
            <Route path="/admin/profile" element={<Profile />} />
            <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
          </Route>
        </Route>

        {/* --- CATCH-ALL REDIRECT --- */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;