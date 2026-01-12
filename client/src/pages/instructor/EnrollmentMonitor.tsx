import { useEffect, useState } from 'react';
import API from '../../api/axios';
import { Search, Loader2 } from 'lucide-react';

const EnrollmentMonitor = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchEnrollments = async () => {
    try {
      setLoading(true);
      // Hit the dedicated instructor endpoint
      const { data } = await API.get('/enrollments/instructor-monitor');
      setEnrollments(data);
    } catch (err) {
      console.error("Monitor fetch failed", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnrollments();
  }, []);

  // Filter logic for search bar
  const filteredEnrollments = enrollments.filter((enr: any) => 
    enr.student?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    enr.course?.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return (
    <div className="flex items-center justify-center h-screen gap-2">
      <Loader2 className="animate-spin text-blue-600" /> 
      <span>Loading Enrollment Data...</span>
    </div>
  );

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Enrollment Monitor</h1>
          <p className="text-gray-600">Track students registered in your specific courses.</p>
        </div>
        <div className="bg-white p-3 rounded-xl shadow-sm border flex items-center gap-3 w-96">
          <Search size={18} className="text-gray-400" />
          <input 
            type="text" 
            placeholder="Search student or course code..." 
            className="bg-transparent border-none focus:ring-0 text-sm w-full"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-4 text-xs font-bold uppercase text-gray-500">Student Name</th>
              <th className="p-4 text-xs font-bold uppercase text-gray-500">Email</th>
              <th className="p-4 text-xs font-bold uppercase text-gray-500">Course</th>
              <th className="p-4 text-xs font-bold uppercase text-gray-500">Date Joined</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {filteredEnrollments.length > 0 ? filteredEnrollments.map((enr: any) => (
              <tr key={enr._id} className="hover:bg-blue-50/30 transition">
                <td className="p-4 font-semibold text-gray-900">{enr.student?.name}</td>
                <td className="p-4 text-sm text-gray-600">{enr.student?.email}</td>
                <td className="p-4">
                  <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-bold">
                    {enr.course?.code}
                  </span>
                  <span className="ml-2 text-sm text-gray-600">{enr.course?.title}</span>
                </td>
                <td className="p-4 text-sm text-gray-500">
                  {new Date(enr.createdAt).toLocaleDateString()}
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan={4} className="p-12 text-center text-gray-400">
                  No active enrollments found for your courses.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EnrollmentMonitor;