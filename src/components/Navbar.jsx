import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, List, PlusCircle, PieChart, Search } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();

  const navLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={18}/> },
    { name: 'Applications', path: '/applications', icon: <List size={18}/> },
    { name: 'Discovery', path: '/discovery', icon: <Search size={18}/> },
    { name: 'Add Job', path: '/add-job', icon: <PlusCircle size={18}/> },
    { name: 'Analytics', path: '/analytics', icon: <PieChart size={18}/> },
  ];

  return (
    <nav className="bg-white border-b border-gray-100 fixed w-full top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
        <Link to="/dashboard" className="text-xl font-bold text-blue-600 tracking-tight flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
            <LayoutDashboard size={18} strokeWidth={3} />
          </div>
          <span>SmartTracker</span>
        </Link>

        <div className="hidden md:flex items-center space-x-1">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link 
                key={link.path}
                to={link.path} 
                className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all text-sm font-semibold ${
                  isActive 
                  ? 'bg-blue-50 text-blue-600' 
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-800'
                }`}
              >
                {link.icon}
                <span>{link.name}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}