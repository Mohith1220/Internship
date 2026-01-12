import { useEffect, useState } from 'react';
import API from '../../api/axios';
import { 
  Users, 
  BookOpen, 
  UserPlus, 
  TrendingUp, 
  Loader2, 
  ArrowUpRight,
  Clock
} from 'lucide-react';

const InstructorDashboard = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        const res = await API.get('/instructor/dashboard-stats');
        setData(res.data);
      } catch (err) {
        console.error("Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Loader2 className="animate-spin text-indigo-600" size={40} />
    </div>
  );

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      {/* Header Section */}
      <div className="mb-10 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">Instructor Overview</h1>
          <p className="text-gray-500 font-medium">
            Managing <span className="text-indigo-600 font-bold">{user.department}</span> Department at {user.collegeName}
          </p>
        </div>
        <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border flex items-center gap-3">
          <Clock className="text-indigo-500" size={20} />
          <span className="text-sm font-black text-gray-700 uppercase tracking-widest">Live Sync Active</span>
        </div>
      </div>

      {/* Stats Grid - Department Isolated */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <StatCard 
          icon={<Users className="text-blue-600" />} 
          label="Dept. Students" 
          value={data.stats.totalDeptStudents} 
          color="bg-blue-50" 
        />
        <StatCard 
          icon={<UserPlus className="text-orange-600" />} 
          label="Pending Approvals" 
          value={data.stats.pendingApprovals} 
          color="bg-orange-50" 
          highlight={data.stats.pendingApprovals > 0}
        />
        <StatCard 
          icon={<BookOpen className="text-indigo-600" />} 
          label="My Active Courses" 
          value={data.myCourses.length} 
          color="bg-indigo-50" 
        />
        <StatCard 
          icon={<TrendingUp className="text-emerald-600" />} 
          label="Seat Occupancy" 
          value={`${data.stats.occupancyRate}%`} 
          color="bg-emerald-50" 
        />
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Course Cards */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-black text-gray-800 flex items-center gap-2">
            <ArrowUpRight className="text-indigo-600" /> ACTIVE_CURRICULUM
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.myCourses.map((course: any) => (
              <div key={course._id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all group">
                <div className="flex justify-between items-start mb-4">
                  <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${
                    course.status === 'Published' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {course.status}
                  </span>
                  <h3 className="font-mono text-gray-400 font-bold">{course.code}</h3>
                </div>
                <h4 className="text-gray-900 font-bold text-lg mb-4 group-hover:text-indigo-600 transition-colors">{course.title}</h4>
                
                <div className="space-y-3">
                  <div className="flex justify-between text-xs font-bold text-gray-400 uppercase tracking-tighter">
                    <span>Enrollment Velocity</span>
                    <span>{course.enrolledCount} / {course.capacity}</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-indigo-600" 
                      style={{ width: `${(course.enrolledCount / course.capacity) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Departmental Sidebar */}
        <div className="space-y-6">
          <div className="bg-gray-900 p-8 rounded-3xl text-white shadow-xl shadow-gray-200">
            <h3 className="text-lg font-bold mb-4">Department Notice</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              You are currently viewing data for the <span className="text-indigo-400 font-bold">{user.department}</span> department. 
              All student approvals and course visibility are restricted to this scope.
            </p>
            {data.stats.pendingApprovals > 0 && (
              <div className="p-4 bg-indigo-600/20 border border-indigo-600/30 rounded-2xl">
                <p className="text-xs font-bold text-indigo-300 uppercase tracking-widest mb-1">Action Required</p>
                <p className="text-sm font-medium">There are {data.stats.pendingApprovals} students awaiting your departmental approval.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value, color, highlight }: any) => (
  <div className={`${color} p-6 rounded-3xl border border-white shadow-sm transition-transform hover:-translate-y-1`}>
    <div className="flex items-center gap-4">
      <div className="p-4 bg-white rounded-2xl shadow-sm">{icon}</div>
      <div>
        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{label}</p>
        <p className={`text-2xl font-black ${highlight ? 'text-red-600 animate-pulse' : 'text-gray-900'}`}>{value}</p>
      </div>
    </div>
  </div>
);

export default InstructorDashboard;