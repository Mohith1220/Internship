import { useEffect, useState } from 'react';
import API from '../../api/axios';
import { BookCheck, Check, X, AlertCircle } from 'lucide-react';

const CourseApprovals = () => {
  const [courses, setCourses] = useState([]);

  const loadCourses = async () => {
    const { data } = await API.get('/authority/pending-courses');
    setCourses(data);
  };

  useEffect(() => { loadCourses(); }, []);

  const handleReview = async (id: string, status: 'Published' | 'Draft') => {
    await API.patch(`/authority/course-review`, { courseId: id, status });
    loadCourses();
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-black text-gray-900 mb-8 flex items-center gap-3">
        <BookCheck className="text-indigo-600" /> Course Review Queue
      </h1>

      <div className="grid grid-cols-1 gap-4">
        {courses.map((course: any) => (
          <div key={course._id} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex justify-between items-center">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-black px-2 py-1 bg-indigo-100 text-indigo-700 rounded uppercase">
                  {course.department}
                </span>
                <h3 className="text-lg font-bold text-gray-800">{course.title} ({course.code})</h3>
              </div>
              <p className="text-sm text-gray-500 font-medium">Submitted by: {course.instructor?.name}</p>
            </div>

            <div className="flex gap-3">
              <button 
                onClick={() => handleReview(course._id, 'Published')}
                className="p-3 bg-green-50 text-green-600 rounded-2xl hover:bg-green-600 hover:text-white transition-all"
                title="Approve & Publish"
              >
                <Check size={20} />
              </button>
              <button 
                onClick={() => handleReview(course._id, 'Draft')}
                className="p-3 bg-red-50 text-red-600 rounded-2xl hover:bg-red-600 hover:text-white transition-all"
                title="Reject Submission"
              >
                <X size={20} />
              </button>
            </div>
          </div>
        ))}
        {courses.length === 0 && (
          <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-200">
            <AlertCircle className="mx-auto text-gray-300 mb-4" size={48} />
            <p className="text-gray-400 font-bold tracking-tight">No courses pending review for your institution.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseApprovals;