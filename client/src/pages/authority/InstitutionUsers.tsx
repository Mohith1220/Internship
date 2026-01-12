import { useEffect, useState } from 'react';
import API from '../../api/axios';
import { CheckCircle, UserCheck, ShieldAlert, GraduationCap, Briefcase } from 'lucide-react';

const InstitutionUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const fetchUsers = async () => {
    try {
      setLoading(true);
      // Fetches only users from this Authority's college
      const { data } = await API.get('/authority/institution-users');
      setUsers(data);
    } catch (err) {
      console.error("Failed to fetch institutional members");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleApprove = async (id: string) => {
    try {
        // Ensure the ID is being passed correctly
        await API.patch(`/authority/approve-user/${id}`);
        
        // Alert success and refresh the list
        alert("Instructor verified successfully!");
        fetchUsers(); 
    } catch (err: any) {
        // This will now show you the specific error message from the backend
        const errorMsg = err.response?.data?.message || "Approval failed";
        alert(`MANDATE_REJECTED: ${errorMsg}`);
    }
    };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="mb-10">
        <h1 className="text-3xl font-black text-gray-900 flex items-center gap-3">
          <UserCheck className="text-indigo-600" /> Member Verification
        </h1>
        <p className="text-gray-500 font-medium mt-1">
          Managing personnel for <span className="text-indigo-600 font-bold">{user.collegeName}</span>
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {users.map((u: any) => (
          <div key={u._id} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex items-center gap-4">
              <div className={`p-4 rounded-2xl ${u.role === 'Instructor' ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'}`}>
                {u.role === 'Instructor' ? <Briefcase size={24} /> : <GraduationCap size={24} />}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-gray-800">{u.name}</h3>
                  <span className="text-[10px] font-black px-2 py-0.5 bg-gray-100 text-gray-500 rounded uppercase tracking-widest">
                    {u.department}
                  </span>
                </div>
                <p className="text-sm text-gray-500">{u.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 w-full md:w-auto">
              {!u.isApproved ? (
                <div className="flex gap-2 w-full">
                  <button 
                    onClick={() => handleApprove(u._id)}
                    className="flex-1 md:flex-none bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-indigo-700 transition flex items-center justify-center gap-2 shadow-lg shadow-indigo-100"
                  >
                    <CheckCircle size={18} /> Approve {u.role}
                  </button>
                </div>
              ) : (
                <span className="flex items-center gap-2 text-green-600 font-bold bg-green-50 px-4 py-2 rounded-xl border border-green-100 text-sm">
                  <CheckCircle size={18} /> Verified Access
                </span>
              )}
            </div>
          </div>
        ))}

        {users.length === 0 && !loading && (
          <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-200">
            <ShieldAlert className="mx-auto text-gray-300 mb-4" size={48} />
            <p className="text-gray-400 font-bold">No registered members found for your institution.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default InstitutionUsers;