import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Book, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  PlayCircle, 
  BarChart3, 
  Loader2,
  Sparkles
} from 'lucide-react';
import API from '../../api/axios';

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [enrollments, setEnrollments] = useState<any[]>([]);
  const [stats, setStats] = useState({ enrolled: 0, pending: 0, credits: 0 });
  const [loading, setLoading] = useState(true);
  
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        // Fetch enrollments which now include progress populated from the backend
        const { data } = await API.get('/enrollments/my-enrollments');
        setEnrollments(data);

        const enrolled = data.filter((e: any) => e.status === 'Enrolled');
        const pending = data.filter((e: any) => e.status === 'Waitlisted').length;
        const credits = enrolled.reduce((acc: number, curr: any) => acc + (curr.course?.credits || 0), 0);

        setStats({ enrolled: enrolled.length, pending, credits });
      } catch (err) {
        console.error("Dashboard sync failed", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center text-indigo-600 font-mono">
      <Loader2 className="animate-spin mr-2" /> SYNCING_ACADEMIC_RECORDS...
    </div>
  );

  return (
    <div className="p-8 bg-gray-50 min-h-screen font-sans">
      <header className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">
            Hello, {user.name?.split(' ')[0] || 'Scholar'}!
          </h1>
          <p className="text-gray-500 font-medium">
            {user.collegeName} • USN: <span className="font-mono text-indigo-600">{user.details?.usn || 'PENDING'}</span>
          </p>
        </div>
        <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-3">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-bold text-gray-700 uppercase tracking-widest">System Online</span>
        </div>
      </header>

      {/* Top Level Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <StatCard icon={<CheckCircle className="text-green-600" />} label="Active Courses" value={stats.enrolled} color="bg-green-50" />
        <StatCard icon={<Clock className="text-orange-600" />} label="Waitlisted" value={stats.pending} color="bg-orange-50" />
        <StatCard icon={<Book className="text-blue-600" />} label="Earned Credits" value={stats.credits} color="bg-blue-50" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Course Progress Section */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-xl font-black text-gray-800 flex items-center gap-2 mb-4">
            <PlayCircle className="text-indigo-600" /> CONTINUE_LEARNING
          </h3>
          
          {enrollments.filter(e => e.status === 'Enrolled').length > 0 ? (
            enrollments.filter(e => e.status === 'Enrolled').map((enr: any) => (
              <div key={enr._id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all group">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-bold text-lg text-gray-900 group-hover:text-indigo-600 transition-colors">{enr.course?.title}</h4>
                    <p className="text-xs text-gray-400 font-mono uppercase">{enr.course?.code} • {enr.course?.instructor?.name}</p>
                  </div>
                  <button 
                    onClick={() => navigate(`/student/course/${enr.course?._id}`)}
                    className="p-3 bg-gray-900 text-white rounded-2xl hover:scale-110 transition-transform"
                  >
                    <PlayCircle size={20} />
                  </button>
                </div>

                {/* Progress Bar Logic */}
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                    <span className="text-gray-400">Course Completion</span>
                    <span className="text-indigo-600">{enr.videoCompleted ? '100%' : '0%'}</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-indigo-600 transition-all duration-1000" 
                      style={{ width: enr.videoCompleted ? '100%' : '5%' }}
                    ></div>
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                    {enr.course?.ai_metadata?.difficulty && (
                        <span className="text-[9px] font-bold px-2 py-1 bg-indigo-50 text-indigo-600 rounded-lg flex items-center gap-1">
                            <Sparkles size={10} /> AI_DIFFICULTY: {enr.course.ai_metadata.difficulty}
                        </span>
                    )}
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white p-12 rounded-3xl border-2 border-dashed border-gray-200 text-center">
                <BarChart3 className="mx-auto text-gray-300 mb-4" size={48} />
                <p className="text-gray-500 font-bold">No active enrollments found.</p>
                <button onClick={() => navigate('/student/catalog')} className="mt-4 text-indigo-600 font-black text-sm uppercase">Browse Catalog →</button>
            </div>
          )}
        </div>

        {/* Sidebar: Notifications/Info */}
        <div className="space-y-6">
          <div className="bg-gray-900 p-8 rounded-3xl text-white shadow-xl shadow-gray-200">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <AlertCircle size={20} className="text-indigo-400" /> Academic Status
            </h3>
            <div className="space-y-4 text-sm text-gray-400 leading-relaxed">
              <p>
                You are registered in <span className="text-white font-bold">{user.details?.semester || '1st'} Semester</span>.
              </p>
              <div className="h-px bg-gray-800 w-full"></div>
              <p>
                The <span className="text-indigo-400">Policy Engine</span> has locked your credit limit to <span className="text-white font-bold">18 units</span> for this phase.
              </p>
            </div>
          </div>

          <div className="bg-indigo-50 p-6 rounded-3xl border border-indigo-100">
             <h4 className="text-indigo-900 font-bold text-sm mb-2 uppercase tracking-tighter">AI Study Buddy Tips</h4>
             <p className="text-xs text-indigo-700 leading-normal">
                Based on your enrolled courses, AI recommends focusing on 
                <strong> {enrollments[0]?.course?.ai_metadata?.key_concepts?.[0] || 'Core Fundamentals'}</strong> this week.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value, color }: any) => (
  <div className={`${color} p-8 rounded-3xl border border-white shadow-sm transition-transform hover:-translate-y-1`}>
    <div className="flex items-center gap-5">
      <div className="p-4 bg-white rounded-2xl shadow-sm">{icon}</div>
      <div>
        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{label}</p>
        <p className="text-3xl font-black text-gray-900 leading-none">{value}</p>
      </div>
    </div>
  </div>
);

export default StudentDashboard;