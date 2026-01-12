import { useEffect, useState } from 'react';
import API from '../../api/axios';
import { Landmark, CheckCircle, XCircle } from 'lucide-react';

const AuthorityRequests = () => {
  const [requests, setRequests] = useState([]);

  const fetchRequests = async () => {
    // Fetch users with role 'College Authority' who are not yet approved
    const { data } = await API.get('/admin/pending-authorities');
    setRequests(data);
  };

  useEffect(() => { fetchRequests(); }, []);

  const handleAction = async (id: string, approve: boolean) => {
    try {
      await API.patch(`/admin/verify-authority/${id}`, { approve });
      fetchRequests();
    } catch (err) { alert("Verification action failed"); }
  };

  return (
    <div className="min-h-screen bg-slate-950 p-8 font-mono text-slate-300">
      <h1 className="text-2xl font-bold text-red-500 mb-8 flex items-center gap-2">
        <Landmark /> PENDING_AUTHORITY_MANDATES
      </h1>

      <div className="space-y-4">
        {requests.map((auth: any) => (
          <div key={auth._id} className="bg-slate-900 border border-slate-800 p-6 rounded-lg flex justify-between items-center shadow-lg">
            <div>
              <h3 className="text-white font-bold text-lg">{auth.name}</h3>
              <p className="text-blue-400 text-sm tracking-widest">{auth.collegeName}</p>
              <p className="text-xs text-slate-500 mt-1">Email: {auth.email}</p>
            </div>
            <div className="flex gap-4">
              <button onClick={() => handleAction(auth._id, true)} className="p-2 text-green-500 hover:bg-green-500/10 rounded border border-green-800 transition">
                <CheckCircle size={24} />
              </button>
              <button onClick={() => handleAction(auth._id, false)} className="p-2 text-red-500 hover:bg-red-500/10 rounded border border-red-800 transition">
                <XCircle size={24} />
              </button>
            </div>
          </div>
        ))}
        {requests.length === 0 && <p className="text-slate-600 italic text-center py-20">No pending authority requests in queue.</p>}
      </div>
    </div>
  );
};

export default AuthorityRequests;