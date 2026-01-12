import { useEffect, useState } from 'react';
import API from '../../api/axios';
import { UserCheck, ShieldAlert, CheckCircle } from 'lucide-react';

const StudentApproval = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const instructor = JSON.parse(localStorage.getItem('user') || '{}');

  const fetchStudents = async () => {
  try {
    setLoading(true);
    // MUST match the backend route: router.get('/pending-students', ...)
    const { data } = await API.get('/instructor/pending-students'); 
    setStudents(data);
  } catch (err: any) {
    console.error("Fetch failed", err.response?.data);
    // If you see a 404 here, it means the route isn't registered in server/index.js
  } finally {
    setLoading(false);
  }
};

  useEffect(() => { fetchStudents(); }, []);

  const handleApprove = async (id: string) => {
    try {
      await API.patch(`/instructor/approve-student/${id}`);
      alert("Student Approved!");
      fetchStudents();
    } catch (err) {
      alert("Approval Error");
    }
  };

  if (loading) return <div className="p-8 text-indigo-600 animate-pulse font-bold">Scanning Department Records...</div>;

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-gray-900 flex items-center gap-3">
          <UserCheck className="text-indigo-600" /> Student Verification
        </h1>
        <p className="text-gray-500 font-medium">
          Approving students for: <span className="text-indigo-600 font-bold">{instructor.department} Department</span>
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {students.map((student: any) => (
          <div key={student._id} className="bg-white p-6 rounded-3xl border border-gray-100 flex justify-between items-center shadow-sm">
            <div>
              <h3 className="text-lg font-bold text-gray-800">{student.name}</h3>
              <p className="text-sm text-gray-400 font-mono">{student.email}</p>
            </div>
            <button 
              onClick={() => handleApprove(student._id)}
              className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-indigo-700 transition flex items-center gap-2"
            >
              <CheckCircle size={18} /> Approve Enrollment
            </button>
          </div>
        ))}

        {students.length === 0 && (
          <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-200">
            <ShieldAlert className="mx-auto text-gray-300 mb-4" size={48} />
            <p className="text-gray-400 font-bold">No students from {instructor.department} are pending approval.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentApproval;