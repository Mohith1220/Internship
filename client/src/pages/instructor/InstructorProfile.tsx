import { useEffect, useState } from 'react';
import { LogOut, Briefcase, Building2, Quote, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import API from '../../api/axios';

const InstructorProfile = () => {
  const navigate = useNavigate();
  const [instructorData, setInstructorData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Initial user from localStorage as a fallback
  const localUser = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        // Fetch fresh instructor data from the backend profile endpoint
        const { data } = await API.get('/auth/profile'); 
        setInstructorData(data);
        
        // Keep localStorage in sync with the latest database data
        localStorage.setItem('user', JSON.stringify(data));
      } catch (err) {
        console.error("Failed to fetch instructor profile:", err);
        // Fallback to local storage if the API call fails
        setInstructorData(localUser);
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

  if (loading && !instructorData) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <Loader2 className="animate-spin text-slate-700" size={48} />
      </div>
    );
  }

  const displayUser = instructorData || localUser;

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-sm border overflow-hidden">
        {/* Profile Header Background */}
        <div className="h-40 bg-slate-800"></div>
        
        <div className="px-8 pb-8">
          <div className="relative flex justify-between items-end -mt-12 mb-8">
            <div className="p-1 bg-white rounded-2xl shadow-md">
              <div className="w-24 h-24 bg-slate-100 rounded-xl flex items-center justify-center text-slate-700 border-4 border-white font-bold text-3xl uppercase">
                {displayUser.name?.charAt(0)}
              </div>
            </div>
            <button 
              onClick={handleSignout} 
              className="flex items-center gap-2 px-6 py-2 border-2 border-red-100 text-red-600 rounded-xl font-bold hover:bg-red-50 transition"
            >
              <LogOut size={18} /> Sign Out
            </button>
          </div>

          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">{displayUser.name}</h1>
            <p className="text-slate-500 font-medium">{displayUser.email}</p>
            <div className="inline-block mt-2 px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-bold uppercase tracking-wider">
              Instructor Account
            </div>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InfoCard 
                icon={<Building2 className="text-slate-400" />} 
                label="Department" 
                value={displayUser.details?.department || 'Not Assigned'} 
              />
              <InfoCard 
                icon={<Briefcase className="text-slate-400" />} 
                label="Designation" 
                value={displayUser.details?.designation || 'Faculty Member'} 
              />
            </div>

            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 italic text-slate-600 relative">
              <Quote size={24} className="mb-2 text-slate-200" />
              <p className="relative z-10">
                {displayUser.details?.bio || "No professional biography has been provided yet."}
              </p>
            </div>

            <div className="pt-6 border-t border-gray-100">
              <p className="text-xs text-gray-400 font-medium">
                Last Profile Update: {displayUser.updatedAt ? new Date(displayUser.updatedAt).toLocaleDateString() : 'Initial Setup'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Reusable card for cleaner code
const InfoCard = ({ icon, label, value }: { icon: any, label: string, value: string }) => (
  <div className="flex items-center gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100 shadow-sm transition hover:shadow-md">
    <div className="p-3 bg-white rounded-xl shadow-sm">
      {icon}
    </div>
    <div>
      <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">{label}</p>
      <p className="font-bold text-slate-800">{value}</p>
    </div>
  </div>
);

export default InstructorProfile;