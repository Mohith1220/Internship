import { useEffect, useState } from 'react';
import { LogOut, ShieldCheck, Landmark, Loader2, Mail, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import API from '../../api/axios';

const AuthorityProfile = () => {
  const navigate = useNavigate();
  const [authorityData, setAuthorityData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Initial user from localStorage for instant UI shell
  const localUser = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        // Discovery: Fetching the authoritative record from the database
        const { data } = await API.get('/auth/profile');
        setAuthorityData(data);
        
        // Sync local storage with the latest database state
        localStorage.setItem('user', JSON.stringify(data));
      } catch (err) {
        console.error("Authority profile sync failed:", err);
        // Fallback to local storage if API is unreachable
        setAuthorityData(localUser);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleSignout = () => {
    localStorage.clear();
    navigate('/login');
  };

  if (loading && !authorityData) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 text-indigo-900">
        <Loader2 className="animate-spin mr-2" /> 
        <span className="font-bold uppercase tracking-tighter">Verifying Credentials...</span>
      </div>
    );
  }

  const displayUser = authorityData || localUser;

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl border overflow-hidden">
        {/* Header Banner - High Contrast for Authority Role */}
        <div className="h-40 bg-indigo-950"></div>
        
        <div className="p-8">
          <div className="relative flex justify-between items-end -mt-20 mb-8">
            <div className="w-32 h-32 bg-indigo-600 rounded-full flex items-center justify-center text-white border-8 border-white shadow-lg text-4xl font-black uppercase">
               {displayUser.name?.charAt(0)}
            </div>
            <button 
              onClick={handleSignout} 
              className="flex items-center gap-2 px-6 py-2 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition shadow-lg hover:scale-105 active:scale-95"
            >
              <LogOut size={18} /> Sign Out
            </button>
          </div>

          <div className="mb-8 border-b pb-8 border-gray-100">
            <h1 className="text-3xl font-bold text-gray-900">{displayUser.name}</h1>
            <div className="flex flex-wrap gap-4 mt-3">
              <div className="flex items-center gap-2 text-indigo-600 font-bold px-3 py-1 bg-indigo-50 rounded-lg text-sm">
                <ShieldCheck size={18} /> Academic Governance Officer
              </div>
              <div className="flex items-center gap-2 text-gray-500 font-medium text-sm">
                <Mail size={16} /> {displayUser.email}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Administrative Domain Card */}
            <div className="p-6 bg-indigo-50 rounded-2xl border border-indigo-100 flex items-start gap-4 shadow-sm">
              <Landmark className="text-indigo-600 mt-1" />
              <div>
                <h3 className="font-black text-indigo-900 uppercase text-[10px] tracking-widest mb-1">Administrative Domain</h3>
                <p className="text-indigo-800 text-lg font-bold">{displayUser.details?.department || 'University Registrar'}</p>
                <p className="text-xs text-indigo-600 mt-2 font-medium leading-relaxed">
                  High-level access: Modification of institutional policy, course approval, and management of global audit trails enabled.
                </p>
              </div>
            </div>

            {/* System Context Card */}
            <div className="p-6 bg-gray-50 rounded-2xl border border-gray-200 flex items-start gap-4">
              <Calendar className="text-gray-400 mt-1" />
              <div>
                <h3 className="font-black text-gray-500 uppercase text-[10px] tracking-widest mb-1">Account Metadata</h3>
                <div className="space-y-2 mt-3">
                    <p className="text-sm font-bold text-gray-700">Role: <span className="font-medium text-gray-600 capitalize">{displayUser.role}</span></p>
                    <p className="text-sm font-bold text-gray-700">Created: <span className="font-medium text-gray-600">{new Date(displayUser.createdAt).toLocaleDateString()}</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthorityProfile;