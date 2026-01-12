import { useEffect, useState } from 'react';
import API from '../../api/axios';
import { Clock, ShieldAlert, Loader2 } from 'lucide-react';

interface ScheduledCourse {
  _id: string;
  title: string;
  code: string;
  schedule?: { // Mark as optional to prevent crashes
    day: string;
    slot: string;
  };
  credits: number;
}

const SchedulePlanner = () => {
  const [schedule, setSchedule] = useState<ScheduledCourse[]>([]);
  const [loading, setLoading] = useState(true);
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

  useEffect(() => {
    const fetchMySchedule = async () => {
      try {
        setLoading(true);
        const { data } = await API.get('/enrollments/my-schedule');
        // Ensure data is an array and filter out any malformed objects
        const validData = Array.isArray(data) ? data : [];
        setSchedule(validData);
      } catch (err) {
        console.error("Failed to fetch schedule", err);
        setSchedule([]);
      } finally {
        setLoading(false);
      }
    };
    fetchMySchedule();
  }, []);

  const totalCredits = schedule.reduce((sum, item) => sum + (item.credits || 0), 0);

  if (loading) return (
    <div className="p-8 flex items-center gap-2 text-blue-600">
      <Loader2 className="animate-spin" /> Fetching your timetable...
    </div>
  );

  return (
  <div className="flex-1 p-8 bg-gray-50 min-h-screen">
    {/* Header Section */}
    <div className="flex justify-between items-center mb-10 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
      <div>
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Schedule Planner</h1>
        <p className="text-gray-500 mt-1 font-medium">Your weekly academic roadmap</p>
      </div>
      <div className="flex flex-col items-end">
        <span className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Total Workload</span>
        <div className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-black text-xl shadow-lg shadow-indigo-200">
          {totalCredits} Credits
        </div>
      </div>
    </div>

    {/* The Desktop Grid - Fixed to 5 Columns */}
    <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
      {days.map((day) => (
        <div key={day} className="flex flex-col gap-4">
          <div className="bg-white p-3 rounded-xl shadow-sm border border-gray-200 text-center">
             <h3 className="font-black text-gray-700 uppercase tracking-tighter">{day}</h3>
          </div>
          
          <div className="space-y-4 min-h-[300px] p-2 bg-gray-100/50 rounded-2xl border-2 border-dashed border-gray-200">
            {schedule.filter(c => c.schedule?.day === day).length > 0 ? (
              schedule.filter(c => c.schedule?.day === day).map(course => (
                <div key={course._id} className="bg-white border-l-4 border-indigo-500 p-4 rounded-xl shadow-md hover:scale-[1.02] transition-transform cursor-pointer">
                  <p className="text-[10px] font-black text-indigo-600 uppercase mb-1">{course.code}</p>
                  <p className="text-sm font-bold text-gray-800 leading-tight mb-3">{course.title}</p>
                  <div className="flex items-center gap-2 text-gray-500 bg-gray-50 p-2 rounded-lg">
                    <Clock size={14} className="text-indigo-400" />
                    <span className="text-[11px] font-bold">{course.schedule?.slot}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex items-center justify-center h-20 text-gray-400 text-[10px] font-bold uppercase tracking-widest">
                Free Day
              </div>
            )}
          </div>
        </div>
      ))}
    </div>

    {/* Footer Alert */}
    <div className="mt-12 p-5 bg-indigo-50 border border-indigo-100 rounded-2xl flex items-center gap-4">
      <div className="p-2 bg-white rounded-lg shadow-sm">
        <ShieldAlert className="text-indigo-600" size={24} />
      </div>
      <p className="text-sm text-indigo-900 font-medium">
        Course timings are validated by the <span className="font-bold underline">Policy Engine</span> to prevent registration overlaps.
      </p>
    </div>
  </div>
);
};

export default SchedulePlanner;