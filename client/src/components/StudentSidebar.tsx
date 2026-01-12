import { LayoutDashboard, BookSearch, CalendarDays, ClipboardList, UserCircle, LogOut} from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';

const StudentSidebar = () => {
  const navigate = useNavigate();
  
  const menuItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/student/dashboard' },
    { icon: <BookSearch size={20} />, label: 'Course Catalog', path: '/student/catalog' },
    { icon: <CalendarDays size={20} />, label: 'Schedule Planner', path: '/student/schedule' },
    { icon: <ClipboardList size={20} />, label: 'My Enrollments', path: '/student/enrollments' },
    { icon: <UserCircle size={20} />, label: 'My Profile', path: '/student/profile' },
  ];

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="w-64 h-screen bg-indigo-900 text-white flex flex-col shadow-2xl">
      <div className="p-8">
        <h1 className="text-2xl font-black tracking-tighter flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center text-white">A</div>
          ACADEMIC
        </h1>
        <p className="text-[10px] text-indigo-300 font-bold uppercase tracking-widest mt-1">Student Portal</p>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group ${
                isActive ? 'bg-indigo-700 text-white shadow-lg' : 'text-indigo-200 hover:bg-indigo-800'
              }`
            }
          >
            {item.icon}
            <span className="font-semibold text-sm">{item.label}</span>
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

export default StudentSidebar;