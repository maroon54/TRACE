import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, Users, Store, ShoppingCart, History, 
  Settings, ChevronDown 
} from 'lucide-react';
// Import logo
import logo from '../assets/logo.png';

export default function Sidebar() {
  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Orders', href: '/orders', icon: ShoppingCart }, // New Orders menu item
    { name: 'Users', href: '/users', icon: Users, hasSub: true },
    { name: 'Marketplace Moderation', href: '/listings', icon: Store },
    { name: 'Transaction History', href: '/history', icon: History },
  ];

  return (
    <div className="w-72 bg-white border-r border-gray-100 flex flex-col h-screen font-sans antialiased">
      {/* Brand Logo */}
      <div className="p-8 flex justify-center items-center">
        <img 
          src={logo} 
          alt="T.R.A.C.E Logo" 
          className="w-24 h-24 object-contain"
        />
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1">
        {navigation.map((item) => (
          <div key={item.name}>
            <NavLink
              to={item.href}
              className={({ isActive }) => `
                flex items-center justify-between px-4 py-2.5 rounded-lg transition-all duration-200
                ${isActive 
                  ? 'bg-[#E6F2EB] text-[#008236]' 
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}
              `}
            >
              <div className="flex items-center gap-3 text-[14px] font-medium">
                <item.icon className="w-5 h-5 opacity-80" />
                {item.name}
              </div>
              {item.hasSub && <ChevronDown className="w-4 h-4 opacity-30" />}
            </NavLink>
          </div>
        ))}

        <div className="pt-4 mt-2 border-t border-gray-50">
          <NavLink 
            to="/settings" 
            className={({ isActive }) => `
              flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 text-[14px] font-medium
              ${isActive 
                ? 'bg-[#E6F2EB] text-[#008236]' 
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}
            `}
          >
            <Settings className="w-5 h-5 opacity-80" />
            System Settings
          </NavLink>
        </div>
      </nav>

      {/* User Profile Footer */}
      <div className="p-6 mt-auto border-t border-gray-50">
        <div className="flex items-center gap-3">
          <img 
            src="https://ui-avatars.com/api/?name=Marcus+Chen&background=008236&color=fff" 
            className="w-9 h-9 rounded-full" 
            alt="Admin" 
          />
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-semibold text-gray-900 truncate">Marcus Chen</p>
            <p className="text-[11px] text-gray-500">Administrator</p>
          </div>
        </div>
      </div>
    </div>
  );
}