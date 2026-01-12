import { useEffect, useState } from 'react';
import API from '../../api/axios';
import { Clock, User, BookOpen, AlertCircle, Loader2 } from 'lucide-react';

const WaitlistView = () => {
  const [waitlists, setWaitlists] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWaitlists = async () => {
      try {
        setLoading(true);
        // Corrected endpoint for Instructor
        const { data } = await API.get('/enrollments/instructor-waitlist');
        setWaitlists(data);
      } catch (err) {
        console.error("Waitlist fetch failed:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchWaitlists();
  }, []);

  if (loading) return (
    <div className="flex items-center justify-center min-h-screen">
      <Loader2 className="animate-spin text-indigo-600" size={32} />
    </div>
  );

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Waitlist Management</h1>
        <p className="text-gray-500 font-medium">Monitor students waiting for a seat in your courses.</p>
      </header>

      <div className="grid grid-cols-1 gap-4">
        {waitlists.length > 0 ? waitlists.map((enr: any) => (
          <div key={enr._id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-full flex items-center justify-center font-bold">
                #{enr.waitlistPosition}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <User size={16} className="text-gray-400" />
                  <h3 className="font-bold text-gray-900">{enr.student?.name}</h3>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1"><BookOpen size={14}/> {enr.course?.code}</span>
                  <span className="flex items-center gap-1"><Clock size={14}/> {new Date(enr.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            <div className="text-right">
              <span className="block text-xs font-black text-orange-500 uppercase tracking-widest mb-1">Status</span>
              <div className="px-4 py-1 bg-orange-50 text-orange-700 rounded-full text-xs font-bold border border-orange-100">
                Waitlisted
              </div>
            </div>
          </div>
        )) : (
          <div className="bg-white p-20 rounded-3xl border-2 border-dashed flex flex-col items-center text-center">
            <AlertCircle size={48} className="text-gray-200 mb-4" />
            <p className="text-gray-500 font-medium">No students are currently waitlisted for your courses.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default WaitlistView;