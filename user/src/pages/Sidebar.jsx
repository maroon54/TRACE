import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Package, ShoppingCart, User, 
  BarChart2, Star, Plus 
} from 'lucide-react';

// Make sure your logo path is correct based on where Sidebar.jsx is saved!
import logo from '../assets/logo.png'; 

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get the current path to highlight the active menu item automatically
  const currentPath = location.pathname;

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col p-6 hidden md:flex shrink-0 h-screen sticky top-0">
      
      {/* LOGO AREA - CENTERED */}
      <div className="flex items-center justify-center gap-3 mb-10">
        <img 
          src={logo} 
          alt="Company Logo" 
          className="w-24 h-auto object-contain" 
        />
      </div>

      {/* NAVIGATION LINKS */}
      <nav className="flex flex-col gap-2 flex-1">
        <NavItem 
          icon={<LayoutDashboard size={20} />} 
          label="Overview" 
          active={currentPath === '/seller1'} 
          onClick={() => navigate('/seller1')} 
        />
        <NavItem 
          icon={<Package size={20} />} 
          label="Listings" 
          active={currentPath === '/listing'} 
          onClick={() => navigate('/listing')} 
        />
        <NavItem 
          icon={<ShoppingCart size={20} />} 
          label="Orders" 
          active={currentPath === '/seller-orders'} 
          onClick={() => navigate('/seller-orders')} 
        />
        <NavItem 
          icon={<User size={20} />} 
          label="Profile" 
          active={currentPath === '/seller-profile'} 
          onClick={() => navigate('/seller-profile')} 
        />
        
        <NavItem 
          icon={<BarChart2 size={20} />} 
          label="Analytics" 
          active={currentPath === '/analytics'} 
          onClick={() => navigate('/analytics')} 
        />

        {/* UPDATED: Path changed from /reviews to /ratings */}
        <NavItem 
          icon={<Star size={20} />} 
          label="Ratings" 
          active={currentPath === '/ratings'} 
          onClick={() => navigate('/ratings')} 
        />
      </nav>

      {/* CALL TO ACTION BUTTON */}
      <div className="mt-auto">
        <button
          onClick={() => navigate('/seller')}
          className="w-full bg-[#008236] hover:bg-[#00692b] text-white flex items-center justify-center gap-2 py-3 rounded-lg font-semibold transition-colors shadow-sm"
        >
          <Plus size={18} />
          New Listing
        </button>
      </div>
    </aside>
  );
}

// Internal NavItem component for rendering the buttons
function NavItem({ icon, label, active, onClick }) {
  return (
    <button 
      onClick={onClick} 
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors 
        ${active 
          ? 'bg-[#008236]/10 text-[#008236]' 
          : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
        }`}
    >
      {React.cloneElement(icon, { className: active ? 'text-[#008236]' : 'text-slate-400' })}
      {label}
    </button>
  );
}