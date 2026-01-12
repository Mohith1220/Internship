import { NavLink } from 'react-router-dom';
import { Gavel, ShieldCheck, Settings, Users, FileText, BarChart } from 'lucide-react';

const AuthoritySidebar = () => {
  const menuItems = [
    { name: 'Authority Dashboard', path: '/authority/dashboard', icon: <BarChart size={20}/> },
    { name: 'Course Approvals', path: '/authority/approvals', icon: <ShieldCheck size={20}/> },
    { name: 'Policy Manager', path: '/authority/policy', icon: <Settings size={20}/> },
    { name: 'Audit Logs', path: '/authority/logs', icon: <FileText size={20}/> },
    { name: 'User Management', path: '/authority/users', icon: <Users size={20}/> },
  ];

  return (
    <div className="w-64 bg-indigo-950 text-white h-screen p-4 flex flex-col">
      <h2 className="text-xl font-bold mb-8 px-2 border-b border-indigo-800 pb-4 flex items-center gap-2">
        <Gavel size={24} /> Governance
      </h2>
      <nav className="flex-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `flex items-center gap-3 p-3 rounded-lg transition mb-1 ${isActive ? 'bg-indigo-700 text-white' : 'text-indigo-300 hover:bg-indigo-900'}`
            }
          >
            {item.icon}
            {item.name}
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default AuthoritySidebar;