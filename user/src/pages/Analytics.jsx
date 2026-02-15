import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // <--- Added React Router navigation
import Sidebar from './Sidebar'; // Import shared Sidebar
import {
  Bell,
  Download,
  ArrowUp,
  ArrowDown,
  TrendingUp,
  Activity
} from 'lucide-react';

export default function Analytics() {
  const navigate = useNavigate(); // <--- Initialized navigate
  const [timeRange, setTimeRange] = useState('Last 30 Days');

  // Logic to simulate data changing based on timeRange
  const getKpiData = () => {
    switch(timeRange) {
      case 'Last 7 Days':
        return { rev: "₱2,840", trend: "+4.2%", avg: "₱790.00" };
      case 'Year to Date':
        return { rev: "₱84,200", trend: "+22.5%", avg: "₱910.00" };
      default: // Last 30 Days
        return { rev: "₱12,450", trend: "+12.5%", avg: "₱850.00" };
    }
  };

  const currentStats = getKpiData();

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      
      {/* --- SIDEBAR --- */}
      <Sidebar />

      {/* --- MAIN CONTENT AREA --- */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8">
          <h2 className="text-xl font-bold text-slate-800">Performance Analytics</h2>
          
          <div className="flex items-center gap-6">
            <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-colors">
              <Bell size={20} />
            </button>
            <div className="h-6 w-px bg-slate-200"></div>
            
            {/* Profile Button - Now properly navigates to /seller-profile */}
            <button 
              onClick={() => navigate('/seller-profile')} 
              className="flex items-center gap-3 pl-2 hover:bg-slate-50 p-2 rounded-lg transition-colors text-left"
            >
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-900">Eco Corp Ltd.</p>
                <p className="text-xs text-[#008236] font-semibold bg-[#008236]/10 px-2 py-0.5 rounded-full inline-block">Verified Seller</p>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=100&h=100&q=80" 
                alt="Profile" 
                className="w-10 h-10 rounded-full border-2 border-slate-200 object-cover" 
              />
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 bg-slate-50">
          <div className="max-w-7xl mx-auto space-y-6">
            
            {/* Control Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg p-1 shadow-sm">
                {['Last 7 Days', 'Last 30 Days', 'Year to Date'].map((range) => (
                  <button
                    key={range}
                    onClick={() => setTimeRange(range)}
                    className={`px-4 py-2 text-sm font-bold rounded-md transition-all ${
                      timeRange === range 
                      ? 'bg-[#008236] text-white shadow-md shadow-green-100' 
                      : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {range}
                  </button>
                ))}
              </div>
              <button className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-slate-50 shadow-sm transition-all active:scale-95">
                <Download size={16} />
                Export Report
              </button>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <AnalyticCard 
                title="Total Revenue" 
                value={currentStats.rev} 
                trend={currentStats.trend} 
                isPositive={true} 
                icon={<Activity size={20} className="text-[#008236]" />}
              />
              <AnalyticCard 
                title="Avg. Order Value" 
                value={currentStats.avg} 
                trend="-2.1%" 
                isPositive={false} 
                icon={<TrendingUp size={20} className="text-amber-600" />}
              />
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Revenue Overview</h3>
                    <p className="text-sm text-slate-500">Showing data for {timeRange}</p>
                  </div>
                </div>
                
                <div className="h-64 flex items-end justify-between gap-2 px-2">
                  {[40, 65, 45, 80, 55, 70, 40, 60, 75, 50, 85, 95].map((h, i) => (
                    <div key={i} className="w-full bg-[#008236]/10 rounded-t-sm relative group cursor-pointer hover:bg-[#008236]/20 transition-colors">
                      <div 
                        className="absolute bottom-0 left-0 right-0 mx-auto w-4/5 bg-[#008236] rounded-t-sm transition-all group-hover:bg-[#00692b]"
                        style={{ height: `${h}%` }}
                      ></div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between mt-4 text-xs text-slate-400 font-medium px-2">
                  <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
                  <span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col">
                <h3 className="text-lg font-bold text-slate-900 mb-1">Sales by Category</h3>
                <p className="text-sm text-slate-500 mb-8">Distribution of sold materials</p>
                <div className="flex-1 flex flex-col items-center justify-center relative">
                  <div className="w-48 h-48 rounded-full bg-[conic-gradient(#008236_40%,#4ade80_40%_65%,#bbf7d0_65%_85%,#e2e8f0_85%)] relative">
                    <div className="absolute inset-0 m-auto w-32 h-32 bg-white rounded-full flex flex-col items-center justify-center shadow-inner">
                        <span className="text-3xl font-extrabold text-slate-900">42%</span>
                        <span className="text-xs text-slate-500 font-medium">Plastics</span>
                    </div>
                  </div>
                  <div className="w-full mt-8 space-y-3">
                    <LegendItem color="bg-[#008236]" label="Plastics" percent="40%" />
                    <LegendItem color="bg-green-400" label="Metals" percent="25%" />
                    <LegendItem color="bg-green-200" label="Paper" percent="20%" />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}

// --- Helper Components ---
function LegendItem({ color, label, percent }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <div className="flex items-center gap-2">
        <span className={`w-3 h-3 rounded-full ${color}`}></span>
        <span className="text-slate-600">{label}</span>
      </div>
      <span className="font-bold text-slate-900">{percent}</span>
    </div>
  );
}

function AnalyticCard({ title, value, trend, isPositive, icon }) {
    return (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-start mb-4">
                <div className="w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center">
                    {icon}
                </div>
                <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${isPositive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {isPositive ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
                    {trend}
                </div>
            </div>
            <div>
                <p className="text-slate-500 text-sm font-medium mb-1">{title}</p>
                <h4 className="text-2xl font-extrabold text-slate-900">{value}</h4>
            </div>
        </div>
    )
}