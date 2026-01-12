import { useState, useEffect } from 'react';
import API from '../../api/axios';
import { 
  Shield, 
  Search, 
  X, 
  Database, 
  Globe, 
  CheckCircle,
  AlertTriangle,
  Loader2
} from 'lucide-react';

const UserDirectory = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('All');

  const fetchUsers = async () => {
    try {
      setLoading(true);
      // Discovery: Fetching all users from the global registry
      const { data } = await API.get('/admin/all-users');
      setUsers(data);
    } catch (err) {
      console.error("Failed to sync global user registry");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleApprove = async (userId: string) => {
    try {
      await API.patch(`/admin/approve-user/${userId}`);
      setSelectedUser(null);
      fetchUsers(); // Refresh the list
    } catch (err) {
      alert("MANDATE_EXECUTION_FAILED: Check Admin Permissions");
    }
  };

  // Logic: Filtering results by Search Term and Role
  const filteredUsers = users.filter(u => {
  const matchesSearch = u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        u.collegeName.toLowerCase().includes(searchTerm.toLowerCase());
  
  // UPDATED LOGIC: Only show College Authorities in this list for Admin approval
  const isAuthority = u.role === 'College Authority';
  
  const matchesRole = filterRole === 'All' || u.role === filterRole;
  return matchesSearch && matchesRole && isAuthority;
});

  if (loading) return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center text-red-500 font-mono">
      <Loader2 className="animate-spin mr-2" /> INITIALIZING_DEEP_SCAN...
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 p-8 font-mono">
      {/* Header Area */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl font-bold text-red-500 flex items-center gap-3">
            <Shield /> GLOBAL_USER_REGISTRY
          </h1>
          <p className="text-slate-500 mt-1">Total Records: {users.length} | Environment: Production</p>
        </div>

        <div className="flex gap-4 mt-4 md:mt-0">
          <div className="relative">
            <Search className="absolute left-3 top-3 text-slate-500" size={16} />
            <input 
              type="text"
              placeholder="SEARCH_BY_NAME_OR_COLLEGE"
              className="bg-slate-900 border border-slate-800 rounded-lg pl-10 pr-4 py-2 text-sm outline-none focus:border-red-500 transition-all w-64"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select 
            className="bg-slate-900 border border-slate-800 rounded-lg px-4 py-2 text-sm outline-none cursor-pointer"
            onChange={(e) => setFilterRole(e.target.value)}
          >
            <option value="All text-slate-500">FILTER_BY_ROLE</option>
            <option value="Student">Student</option>
            <option value="Instructor">Instructor</option>
            <option value="College Authority">College Authority</option>
          </select>
        </div>
      </div>

      {/* User Table Wrapper */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-800/50 text-slate-500 border-b border-slate-800 uppercase tracking-tighter">
            <tr>
              <th className="p-4">UUID / Identity</th>
              <th className="p-4">Institution</th>
              <th className="p-4">Department</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Access</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredUsers.map((u) => (
              <tr key={u._id} className="hover:bg-slate-800/40 transition-colors group">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-slate-800 rounded text-red-500 flex items-center justify-center font-bold border border-slate-700">
                      {u.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-slate-200">{u.name}</p>
                      <p className="text-[10px] text-slate-500">{u.email}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4 text-blue-400 font-bold">{u.collegeName}</td>
                <td className="p-4 text-slate-400">{u.department || 'N/A'}</td>
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                    u.isApproved ? 'border-green-900 text-green-500 bg-green-950/20' : 'border-red-900 text-red-500 bg-red-950/20'
                  }`}>
                    {u.isApproved ? 'Verified' : 'Pending'}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <button 
                    onClick={() => setSelectedUser(u)}
                    className="text-xs bg-slate-800 px-3 py-1.5 rounded border border-slate-700 hover:border-red-500 hover:text-white transition-all"
                  >
                    DEEP_SCAN
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredUsers.length === 0 && (
          <div className="p-20 text-center text-slate-600 italic">No matching records found in registry.</div>
        )}
      </div>

      {/* METADATA_DEEP_SCAN_MODAL */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-slate-950 border-2 border-red-600 w-full max-w-2xl rounded-lg shadow-[0_0_50px_rgba(220,38,38,0.2)] overflow-hidden">
            
            {/* Modal Header */}
            <div className="bg-red-600/10 border-b border-red-600/30 p-6 flex justify-between items-center">
              <div className="flex items-center gap-3 text-red-500">
                <Database size={24} />
                <h2 className="text-xl font-black uppercase tracking-widest">User Object Deep Scan</h2>
              </div>
              <X className="cursor-pointer text-slate-500 hover:text-white" onClick={() => setSelectedUser(null)} />
            </div>

            <div className="p-8">
              {/* Core Attributes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="space-y-4">
                  <DetailRow label="INTERNAL_ID" value={selectedUser._id} color="text-slate-500" />
                  <DetailRow label="OFFICIAL_ROLE" value={selectedUser.role} color="text-blue-400" />
                  <DetailRow label="INSTITUTION" value={selectedUser.collegeName} color="text-slate-200" />
                </div>
                <div className="space-y-4">
                  <DetailRow label="AUTH_STATUS" value={selectedUser.isApproved ? 'VERIFIED' : 'RESTRICTED'} color={selectedUser.isApproved ? 'text-green-500' : 'text-red-500'} />
                  <DetailRow label="JOIN_DATE" value={new Date(selectedUser.createdAt).toLocaleDateString()} color="text-slate-200" />
                  <DetailRow label="IP_ORIGIN" value="192.168.1.1 (LOCAL)" color="text-slate-500" />
                </div>
              </div>

              {/* Security Actions */}
              {!selectedUser.isApproved && (
                <div className="bg-red-950/20 border border-red-900/50 p-6 rounded-lg mb-8">
                  <h4 className="text-red-500 font-bold mb-2 flex items-center gap-2">
                    <AlertTriangle size={16} /> RESTRICTED_ACCESS_DETECTED
                  </h4>
                  <p className="text-xs text-red-400 mb-6 leading-relaxed">
                    This user identity has not yet been authorized to access institutional assets. 
                    Executing approval will grant full {selectedUser.role} permissions.
                  </p>
                  <button 
                    onClick={() => handleApprove(selectedUser._id)}
                    className="w-full bg-red-600 text-white py-3 rounded font-black hover:bg-red-700 shadow-lg shadow-red-900/40 transition-all flex items-center justify-center gap-2"
                  >
                    <CheckCircle size={18} /> EXECUTE_APPROVAL_MANDATE
                  </button>
                </div>
              )}

              {/* System Footer */}
              <div className="flex items-center justify-between pt-6 border-t border-slate-800 text-[10px] text-slate-600">
                <div className="flex items-center gap-2 uppercase font-black tracking-widest">
                  <Globe size={12} /> System Admin: Authorized Access Only
                </div>
                <div className="italic">CORE_V2.4.0</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Helper Component for Data Rows
const DetailRow = ({ label, value, color }: { label: string, value: string, color: string }) => (
  <div>
    <p className="text-[10px] text-slate-600 font-black uppercase tracking-widest mb-1">{label}</p>
    <p className={`text-sm font-bold truncate ${color}`}>{value}</p>
  </div>
);

export default UserDirectory;