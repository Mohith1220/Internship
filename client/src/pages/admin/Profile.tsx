import { LogOut, Briefcase, Building2, Quote } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleSignout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-sm border overflow-hidden">
        <div className="h-40 bg-slate-800"></div>
        <div className="px-8 pb-8">
          <div className="relative flex justify-between items-end -mt-12 mb-8">
            <div className="w-24 h-24 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-700 border-4 border-white shadow-md font-bold text-3xl">
               {user.name?.charAt(0)}
            </div>
            <button onClick={handleSignout} className="flex items-center gap-2 px-6 py-2 border-2 border-red-100 text-red-600 rounded-xl font-bold hover:bg-red-50 transition">
              <LogOut size={18} /> Sign Out
            </button>
          </div>

          <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
          <p className="text-slate-500 font-medium mb-6">{user.email}</p>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border">
                <Building2 className="text-slate-400" />
                <div>
                  <p className="text-xs text-slate-500 uppercase font-bold">Department</p>
                  <p className="font-bold">{user.details?.department}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border">
                <Briefcase className="text-slate-400" />
                <div>
                  <p className="text-xs text-slate-500 uppercase font-bold">Designation</p>
                  <p className="font-bold">{user.details?.designation}</p>
                </div>
              </div>
            </div>
            <div className="p-6 bg-slate-50 rounded-xl border italic text-slate-600">
              <Quote size={20} className="mb-2 text-slate-300" />
              {user.details?.bio || "No professional biography provided."}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;