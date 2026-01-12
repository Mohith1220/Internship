import { NavLink, useNavigate  } from 'react-router-dom';
import { Gavel, ShieldCheck, Settings, FileText, BarChart3, User, LogOut, UserCheck } from 'lucide-react';

const AuthoritySidebar = () => {
   const navigate = useNavigate();
  const menuItems = [
    { name: 'Dashboard', path: '/authority/dashboard', icon: <BarChart3 size={20}/> },
    { name: 'Course Approvals', path: '/authority/approvals', icon: <ShieldCheck size={20}/> },
    { name: 'Member Approvals', path: '/authority/users', icon: <UserCheck /> },
    { name: 'Policy Manager', path: '/authority/policy', icon: <Settings size={20}/> },
    { name: 'Audit Logs', path: '/authority/logs', icon: <FileText size={20}/> },
    { name: 'My Profile', path: '/authority/profile', icon: <User size={20}/> },
  ];

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="w-64 bg-indigo-950 text-white h-screen p-4 flex flex-col shadow-xl">
      <div className="flex items-center gap-3 px-2 mb-10 border-b border-indigo-800 pb-6">
        <div className="bg-indigo-600 p-2 rounded-lg">
          <Gavel size={24} />
        </div>
        <h2 className="text-xl font-bold tracking-tight">Governance</h2>
      </div>
      
      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `flex items-center gap-3 p-3 rounded-lg transition-all duration-200 ${
                isActive 
                ? 'bg-indigo-600 text-white shadow-md' 
                : 'text-indigo-300 hover:bg-indigo-900 hover:text-white'
              }`
            }
          >
            {item.icon}
            <span className="font-medium">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-indigo-800">
        <button 
          onClick={handleLogout}
          className="flex items-center gap-4 px-4 py-3 w-full text-indigo-300 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all"
        >
          <LogOut size={20} />
          <span className="font-bold text-sm">Sign Out</span>
        </button>
      </div>

    </div>
  );
};

export default AuthoritySidebar;