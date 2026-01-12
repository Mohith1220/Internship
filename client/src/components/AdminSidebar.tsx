import { NavLink } from 'react-router-dom';
import { Shield, Activity, Layout, User, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AdminSidebar = () => {
  const navigate = useNavigate();

  // Updated menu items to include the new Global Registry and Authority Verification pages
  const menuItems = [
    { name: 'Ops Dashboard', path: '/admin/dashboard', icon: <Layout size={20}/> },
    { name: 'User Registry', path: '/admin/users', icon: <User size={20}/> },
    { name: 'Service Health', path: '/admin/health', icon: <Activity size={20}/> }
  ];

  const handleSignout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="w-64 bg-slate-900 border-r border-slate-800 text-slate-300 h-screen p-4 flex flex-col font-mono">
      {/* Branding Header */}
      <h2 className="text-red-500 font-bold mb-10 px-2 flex items-center gap-2">
        <Shield size={20} /> ADMIN_CORE
      </h2>

      {/* Navigation Links */}
      <nav className="flex-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `flex items-center gap-3 p-3 rounded transition mb-2 ${
                isActive 
                  ? 'bg-slate-800 text-white border-l-4 border-red-500 shadow-lg shadow-red-900/10' 
                  : 'hover:bg-slate-800/50 hover:text-slate-100'
              }`
            }
          >
            {item.icon}
            <span className="text-sm font-bold tracking-tighter uppercase">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* Infrastructure Sign Out */}
      <div className="pt-4 border-t border-slate-800">
        <button 
          onClick={handleSignout}
          className="flex items-center gap-3 w-full p-3 rounded transition mb-2 text-slate-500 hover:bg-red-950/20 hover:text-red-500 font-bold"
        >
          <LogOut size={20} />
          <span className="text-sm uppercase tracking-tighter">Terminate_Session</span>
        </button>
      </div>
    </div>
  );
};

export default AdminSidebar;
