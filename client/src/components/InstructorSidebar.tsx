import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  PlusSquare, 
  Users, 
  BarChart3, 
  ListOrdered, 
  User, 
  LogOut, 
  UserCheck // Added icon for approvals
} from 'lucide-react';

const InstructorSidebar = () => {
  const navigate = useNavigate();
  
  const menuItems = [
    { name: 'Dashboard', path: '/instructor/dashboard', icon: <LayoutDashboard size={20}/> },
    { name: 'Create Course', path: '/instructor/create-course', icon: <PlusSquare size={20}/> },
    { name: 'Student Approvals', path: '/instructor/approvals', icon: <UserCheck size={20}/> }, // NEW ITEM
    { name: 'Enrollment Monitor', path: '/instructor/monitor', icon: <Users size={20}/> },
    { name: 'Course Analytics', path: '/instructor/analytics', icon: <BarChart3 size={20}/> },
    { name: 'Waitlist View', path: '/instructor/waitlist', icon: <ListOrdered size={20}/> },
    { name: 'My Profile', path: '/instructor/profile', icon: <User size={20}/> },
  ];

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="w-64 bg-slate-900 text-white h-screen p-4 flex flex-col">
      <h2 className="text-xl font-bold mb-8 px-2 border-b border-slate-700 pb-4">Instructor Portal</h2>
      <nav className="flex-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `flex items-center gap-3 p-3 rounded-lg transition mb-1 ${isActive ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`
            }
          >
            {item.icon}
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button 
          onClick={handleLogout}
          className="flex items-center gap-4 px-4 py-3 w-full text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all"
        >
          <LogOut size={20} />
          <span className="font-bold text-sm">Sign Out</span>
        </button>
      </div>
    </div>
  );
};

export default InstructorSidebar;