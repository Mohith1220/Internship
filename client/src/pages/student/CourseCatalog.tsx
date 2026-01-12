import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Added for navigation
import API from '../../api/axios';
import { 
  PlusCircle, 
  CheckCircle, 
  Clock, 
  Loader2, 
  PlayCircle, 
  Sparkles} from 'lucide-react';

interface Course {
  _id: string;
  title: string;
  code: string;
  credits: number;
  capacity: number;
  enrolledCount: number;
  instructor: { name: string };
  ai_metadata?: {
    difficulty: string;
    key_concepts: string[];
  };
}

interface Enrollment {
  course: string;
  status: string;
  videoCompleted?: boolean; // Add this field
}

const CourseCatalog = () => {
  const navigate = useNavigate();
  const [courses, setCourses] = useState<Course[]>([]);
  const [myEnrollments, setMyEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [coursesRes, enrollmentsRes] = await Promise.all([
        API.get('/courses'),
        API.get('/enrollments/my-enrollments')
      ]);

      setCourses(coursesRes.data);
      
      // 2. Ensure your backend returns the videoCompleted flag (see Step 2 below)
      setMyEnrollments(enrollmentsRes.data.map((enr: any) => ({
        course: enr.course?._id || enr.course,
        status: enr.status,
        videoCompleted: enr.videoCompleted // Capture the progress
      })));
    } catch (err) {
      console.error("Failed to load catalog data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleRegister = async (courseId: string) => {
    try {
      const { data } = await API.post('/enrollments/register', { courseId });
      alert(data.message);
      fetchData();
    } catch (err: any) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  const getEnrollmentStatus = (courseId: string) => {
    const found = myEnrollments.find(enr => enr.course === courseId);
    return found ? found.status : null;
  };

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <header className="mb-10 bg-white p-8 rounded-3xl shadow-sm border-l-8 border-indigo-600 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">
            {user.collegeName} Catalog
          </h1>
          <p className="text-gray-500 font-medium mt-1">
            Official course offerings for {user.department} and other departments.
          </p>
        </div>
        <div className="hidden md:flex gap-2">
            <div className="bg-indigo-50 px-4 py-2 rounded-2xl flex items-center gap-2 text-indigo-700 font-bold text-sm">
                <Sparkles size={16}/> AI_ASSISTED_LEARNING_ACTIVE
            </div>
        </div>
      </header>

      {loading ? (
        <div className="flex items-center gap-3 text-indigo-600 font-bold p-10">
          <Loader2 className="animate-spin" /> Syncing with Academic Infrastructure...
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {courses.map((course) => {
            const status = getEnrollmentStatus(course._id);

            return (
              <div key={course._id} className="group bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center hover:shadow-xl hover:border-indigo-200 transition-all duration-300 gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-[10px] font-black px-3 py-1 bg-gray-100 group-hover:bg-indigo-100 group-hover:text-indigo-700 text-gray-500 rounded-full uppercase tracking-widest transition-colors">
                      {course.code}
                    </span>
                    <h3 className="text-xl font-bold text-gray-900">{course.title}</h3>
                    {course.ai_metadata?.difficulty && (
                        <span className="text-[9px] font-bold px-2 py-0.5 border border-indigo-200 text-indigo-500 rounded uppercase">
                            AI: {course.ai_metadata.difficulty}
                        </span>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-500 font-medium">
                    <span>Inst: <span className="text-gray-800">{course.instructor?.name || 'Staff'}</span></span>
                    <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                    <span>{course.credits} Credits</span>
                  </div>

                  {/* AI Key Concepts Chips */}
                  <div className="flex flex-wrap gap-2 mt-3">
                    {course.ai_metadata?.key_concepts?.slice(0, 3).map((concept, i) => (
                        <span key={i} className="text-[10px] bg-gray-50 text-gray-400 px-2 py-1 rounded-md">#{concept}</span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col items-end gap-3 w-full md:w-auto">
                   <div className="w-full md:w-48">
                        <div className="flex justify-between text-[9px] font-bold text-gray-400 mb-1 uppercase tracking-tighter">
                            <span>Enrollment</span>
                            <span>{course.enrolledCount}/{course.capacity}</span>
                        </div>
                        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div 
                                className={`h-full transition-all duration-500 ${course.enrolledCount >= course.capacity ? 'bg-red-500' : 'bg-indigo-500'}`}
                                style={{ width: `${(course.enrolledCount / course.capacity) * 100}%` }}
                            ></div>
                        </div>
                   </div>

                  <div className="flex items-center gap-3 w-full md:w-auto">
                    {/* ENROLLMENT ACTION LOGIC */}
                    {!status ? (
                        <button 
                        onClick={() => handleRegister(course._id)}
                        disabled={course.enrolledCount >= course.capacity}
                        className={`flex items-center justify-center gap-2 px-8 py-3 rounded-2xl font-bold transition-all shadow-lg w-full md:w-auto ${
                            course.enrolledCount >= course.capacity 
                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                            : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:scale-105 shadow-indigo-100'
                        }`}
                        >
                        <PlusCircle size={20} />
                        {course.enrolledCount >= course.capacity ? 'Course Full' : 'Enroll Now'}
                        </button>
                    ) : status === 'Enrolled' ? (
        <div className="flex flex-col gap-2">
          <button 
            onClick={() => navigate(`/student/course/${course._id}`)}
            className="flex items-center justify-center gap-2 px-8 py-3 bg-gray-900 text-white rounded-2xl hover:bg-black transition-all font-bold shadow-xl"
          >
            <PlayCircle size={20} />
            Go to Classroom
          </button>
          
          {/* 4. Visual Completion Badge */}
          {myEnrollments.find(e => e.course === course._id)?.videoCompleted && (
            <div className="flex items-center justify-center gap-1 text-green-600 font-black text-[10px] uppercase tracking-widest">
              <CheckCircle size={12} /> Milestone_Completed
            </div>
          )}
        </div>
                    ) : (
                        <div className="flex items-center gap-2 px-8 py-3 bg-orange-50 text-orange-700 rounded-2xl border-2 border-orange-200 font-bold cursor-default w-full md:w-auto">
                            <Clock size={20} />
                            Waitlisted
                        </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default CourseCatalog;