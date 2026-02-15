import React from 'react';
import Sidebar from './Sidebar'; // Import shared Sidebar
import { 
  Package, Search, Bell, Settings, Truck, TrendingUp, Trophy, Star, Zap
} from 'lucide-react';
// IMPORT USEAUTH DARI
import { useAuth } from '../AuthContext';

export default function Seller1({ onNavigate }) { // Make sure this matches your file name
  // Kuhaon ang data sa current user
  const { currentUser } = useAuth();

  // Helper function para makuha ang pangalan gikan sa email kung walay displayName set
  const getUserDisplayName = () => {
    if (currentUser?.displayName) return currentUser.displayName;
    if (!currentUser?.email) return 'Seller';
    const emailName = currentUser.email.split('@')[0];
    return emailName.charAt(0).toUpperCase() + emailName.slice(1);
  };

  const displayName = getUserDisplayName();

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      
      {/* --- REPLACED SIDEBAR --- */}
      <Sidebar activePage="dashboard" onNavigate={onNavigate} />

      {/* --- MAIN CONTENT AREA --- */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        
        {/* Header */}
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Search materials, tags..." 
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#008236]"
            />
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4">
              <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-colors">
                <Bell size={20} />
              </button>
              <button 
                onClick={() => onNavigate('profile')}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-colors"
              >
                <Settings size={20} />
              </button>
            </div>
            
            <div className="h-6 w-px bg-slate-200"></div>

            <button 
              onClick={() => onNavigate('profile')}
              className="flex items-center gap-3 pl-2 hover:bg-slate-50 p-2 rounded-lg transition-colors text-left"
            >
              <div className="hidden sm:block">
                {/* --- GI-ILISDAN NAKO ANG "Eco Corp Ltd." NGA HARDCODED --- */}
                <p className="text-sm font-bold text-slate-900">{displayName}</p>
                <p className="text-xs text-[#008236] font-semibold bg-[#008236]/10 px-2 py-0.5 rounded-full inline-block">Verified Seller</p>
              </div>
              {/* --- GI-ILISDAN NAKO ANG IMAGE OG DYNAMIC AVATAR KAY WALA NAMAN TAY CLOUDINARY --- */}
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-700 font-bold border-2 border-slate-200">
                 {displayName.charAt(0)}
              </div>
            </button>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-8 bg-slate-50">
          <div className="max-w-7xl mx-auto space-y-8">
            
            {/* Dashboard Overview Header */}
            
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Seller Dashboard Overview</h2>
              <p className="text-slate-500 mt-1">Welcome back, {displayName}! Your circular economy metrics are up by 12% this month.</p>
            </div>

            {/* Stats Cards Grid (5 items) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* 1. Active Listings (Primary Brand Color) */}
              <StatCard 
                label="Active Listings" 
                value="42" 
                trend="+5.2%" 
                icon={<Package size={24} className="text-[#008236]" />} 
                bg="bg-[#008236]/10" 
                trendColor="text-[#008236] bg-[#008236]/10"
              />
              
              {/* 2. Total Sales (Emerald for Money) - UPDATED TO PESO */}
              <StatCard 
                label="Total Sales" 
                value="₱12,450.00" 
                trend="+12.4%" 
                icon={<TrendingUp size={24} className="text-emerald-600" />} 
                bg="bg-emerald-50" 
                trendColor="text-emerald-700 bg-emerald-100"
              />
              
              {/* 3. Items Sold Total (Sky Blue) */}
              <StatCard 
                label="Items Sold (Total)" 
                value="156" 
                trend="+8.7%" 
                icon={<Truck size={24} className="text-sky-600" />} 
                bg="bg-sky-50" 
                trendColor="text-sky-700 bg-sky-100"
              />

              {/* 4. Average Rating (Orange) */}
              <StatCard 
                label="Average Rating" 
                value="4.9 / 5.0" 
                trend="Top Rated" 
                icon={<Star size={24} className="text-orange-500" />} 
                bg="bg-orange-50" 
                trendColor="text-orange-700 bg-orange-100"
              />

              {/* 5. Sold Today (Purple) */}
              <StatCard 
                label="Sold Today" 
                value="12 Items" 
                trend="High Activity" 
                icon={<Zap size={24} className="text-purple-600" />} 
                bg="bg-purple-50" 
                trendColor="text-purple-700 bg-purple-100"
              />

            </div>

            {/* Banner */}
            <div className="bg-[#008236]/5 border border-[#008236]/20 rounded-xl p-6 flex flex-col md:flex-row items-center gap-6">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm shrink-0">
                <Trophy className="text-[#008236]" size={32} />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h4 className="text-lg font-bold text-slate-900">Top 1% Seller in "Scrap Metals"</h4>
                <p className="text-[#008236] text-sm mt-1 font-medium">You've diverted more waste than 99% of sellers in the region this quarter. Keep it up!</p>
              </div>
              <button className="bg-white text-[#008236] px-5 py-2.5 rounded-lg text-sm font-bold border border-green-200 hover:bg-green-50 transition-colors shadow-sm whitespace-nowrap">
                Download Report
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// --- Sub-Components ---

function StatCard({ label, value, subValue, trend, icon, bg, trendColor }) {
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${bg}`}>
          {icon}
        </div>
        <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${trendColor}`}>{trend}</span>
      </div>
      <div>
        <p className="text-slate-500 text-sm font-medium mb-1">{label}</p>
        <div className="flex items-baseline gap-2">
          <h4 className="text-2xl font-extrabold text-slate-900">{value}</h4>
        </div>
      </div>
    </div>
  );
}