import React, { useState, useEffect } from 'react';
import { Search, Bell, HelpCircle, Users, Package, Wallet, Leaf, AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import { db } from '../firebase';
import { collection, query, onSnapshot, orderBy } from 'firebase/firestore';

export default function AdminHome() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Tooltip State for the Chart
  const [activeTooltip, setActiveTooltip] = useState(null);

  useEffect(() => {
    const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
    
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const ordersData = [];
      querySnapshot.forEach((doc) => {
        ordersData.push({
          docId: doc.id,
          ...doc.data()
        });
      });
      setOrders(ordersData);
      setLoading(false);
    }, (error) => {
      console.error('Error fetching orders for dashboard:', error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // --- Calculations ---
  const parseAmount = (str) => {
    if (!str) return 0;
    return Number(str.toString().replace(/[^0-9.-]+/g,""));
  };

  const totalOrders = orders.length;
  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const acceptedOrders = orders.filter(o => o.status === 'accepted');
  const totalGMV = acceptedOrders.reduce((sum, order) => sum + parseAmount(order.amount), 0);
  const wasteDiverted = acceptedOrders.reduce((sum, order) => {
    const qty = parseAmount(order.quantity);
    return sum + (isNaN(qty) ? 0 : qty);
  }, 0);

  // Pie Chart
  const calculateCategories = () => {
    const counts = {};
    orders.forEach(order => {
      const cat = order.item?.category || 'Other';
      counts[cat] = (counts[cat] || 0) + 1;
    });

    const total = orders.length || 1;
    const sortedCats = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    const colors = ['#008236', '#2E7D32', '#81C784', '#E5E7EB', '#9CA3AF'];
    
    let currentDegree = 0;
    return sortedCats.slice(0, 4).map(([label, count], index) => {
      const percentage = (count / total) * 100;
      const start = currentDegree;
      currentDegree += percentage;
      return { 
        label, 
        percentage: Math.round(percentage), 
        color: colors[index],
        gradientString: `${colors[index]} ${start}% ${currentDegree}%`
      };
    });
  };

  const pieData = calculateCategories();
  const conicGradient = `conic-gradient(${pieData.map(d => d.gradientString).join(', ')})`;

  // --- Dynamic Combo Bar & Line Chart Logic ---
  const getLast6Months = () => {
    const labels = [];
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const d = new Date();
    for (let i = 5; i >= 0; i--) {
      const pastDate = new Date(d.getFullYear(), d.getMonth() - i, 1);
      labels.push({
        label: monthNames[pastDate.getMonth()],
        month: pastDate.getMonth(),
        year: pastDate.getFullYear()
      });
    }
    return labels;
  };

  const monthsData = getLast6Months();
  const chartLabels = monthsData.map(m => m.label);

  let barData = [0, 0, 0, 0, 0, 0]; 
  let lineData = [0, 0, 0, 0, 0, 0];

  orders.forEach(order => {
    let orderDate = null;
    if (order.createdAt?.toDate) {
      orderDate = order.createdAt.toDate();
    } else if (order.createdAt) {
      orderDate = new Date(order.createdAt);
    } else if (order.date) {
      orderDate = new Date(order.date);
    }

    if (orderDate) {
      const monthIdx = monthsData.findIndex(
        m => m.month === orderDate.getMonth() && m.year === orderDate.getFullYear()
      );
      if (monthIdx !== -1) {
        lineData[monthIdx] += 1; 
        const qty = parseAmount(order.quantity) || 1; 
        barData[monthIdx] += qty; 
      }
    }
  });

  const maxValue = Math.max(...barData, ...lineData, 10); 
  const maxY = Math.ceil(maxValue * 1.2); 
  const yAxisSteps = [0, Math.ceil(maxY * 0.25), Math.ceil(maxY * 0.5), Math.ceil(maxY * 0.75), maxY];

  const svgWidth = 600;
  const svgHeight = 280;
  const paddingBottom = 30;
  const paddingLeft = 30;
  const chartW = svgWidth - paddingLeft;
  const chartH = svgHeight - paddingBottom;
  const colWidth = chartW / chartLabels.length;

  const getY = (val) => chartH - (val / maxY) * chartH;
  
  const linePoints = lineData.map((val, i) => {
    const cx = paddingLeft + (i * colWidth) + (colWidth / 2);
    return `${cx},${getY(val)}`;
  }).join(' ');

  if (loading) {
    return (
      <div className="flex-1 bg-[#F9FBFA] min-h-screen flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-[#008236] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1 bg-[#F9FBFA] min-h-screen font-sans antialiased">
      {/* Header */}
      <header className="flex items-center justify-between px-10 py-5 bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="flex-1 max-w-xl relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search analytics..." 
            className="w-full bg-[#F3F7F5] border-none rounded-lg py-2.5 pl-11 pr-4 text-sm focus:ring-2 focus:ring-[#008236]/20 transition-all"
          />
        </div>
        <div className="flex items-center gap-5 ml-8 text-gray-500">
          <div className="relative">
            <Bell className="w-5 h-5 cursor-pointer hover:text-[#008236]" />
            <span className="absolute top-0 right-0 w-2 h-2 bg-[#008236] rounded-full border-2 border-white"></span>
          </div>
          <HelpCircle className="w-5 h-5 cursor-pointer hover:text-[#008236]" />
          <div className="h-6 w-px bg-gray-200"></div>
          <button className="bg-[#008236] text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-[#00682b] transition-all shadow-sm shadow-[#008236]/20">
            Generate Report
          </button>
        </div>
      </header>

      <main className="p-10 space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Dashboard Overview</h1>
          <p className="text-sm text-gray-500 mt-1">Real-time marketplace and sustainability metrics.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard icon={<Package className="text-[#008236]" />} label="Total Orders" value={totalOrders} trend="Live" />
          <StatCard icon={<Users className="text-[#008236]" />} label="Pending Requests" value={pendingOrders} trend="Needs Action" />
          <StatCard icon={<Wallet className="text-[#008236]" />} label="Marketplace GMV" value={`₱${totalGMV.toLocaleString()}`} trend="Completed" />
          <StatCard icon={<Leaf className="text-emerald-500" />} label="Waste Diverted" value={`${wasteDiverted} Units`} trend="Estimated" />
        </div>

        {/* Chart Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* PROFESSIONAL RESPONSIVE CHART */}
          <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-gray-100 shadow-sm flex flex-col relative">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="font-bold text-gray-900">Marketplace Activity</h3>
                <p className="text-xs text-gray-400 mt-1">Units Sold vs Total Transactions</p>
              </div>
              <select className="text-xs font-bold bg-[#F3F7F5] border-none rounded-md p-1.5 outline-none text-[#008236] cursor-pointer">
                <option>Last 6 Months</option>
              </select>
            </div>
            
            <div className="flex-1 w-full min-h-[250px] relative group">
              <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="w-full h-full overflow-visible">
                
                {/* Y-Axis Grid Lines */}
                {yAxisSteps.map((val, i) => {
                  const y = chartH - (val / maxY) * chartH;
                  return (
                    <g key={`grid-${i}`}>
                      <line x1={paddingLeft} y1={y} x2={svgWidth} y2={y} stroke="#F3F4F6" strokeWidth="1" strokeDasharray={i === 0 ? "0" : "4 4"} />
                      <text x={paddingLeft - 10} y={y + 4} textAnchor="end" fontSize="11" fill="#9CA3AF" fontWeight="500">{val}</text>
                    </g>
                  );
                })}

                {/* Hover Highlight Backings */}
                {chartLabels.map((_, i) => {
                  const isHovered = activeTooltip?.index === i;
                  const xPos = paddingLeft + (i * colWidth);
                  const cx = xPos + (colWidth / 2);
                  if (!isHovered) return null;
                  return (
                    <g key={`highlight-${i}`}>
                      <rect x={xPos} y={0} width={colWidth} height={chartH} fill="#F3F7F5" opacity="0.5" rx="4" />
                      <line x1={cx} y1={0} x2={cx} y2={chartH} stroke="#008236" strokeWidth="1" strokeDasharray="4 4" opacity="0.3" />
                    </g>
                  );
                })}

                {/* Bars (Units Sold) */}
                {barData.map((val, i) => {
                  const cx = paddingLeft + (i * colWidth) + (colWidth / 2);
                  const y = getY(val);
                  const height = chartH - y;
                  const isHovered = activeTooltip?.index === i;
                  return (
                    <rect
                      key={`bar-${i}`}
                      x={cx - 16}
                      y={y}
                      width="32"
                      height={height}
                      fill={isHovered ? "#008236" : "#006B2D"} // Brightens on hover
                      rx="4"
                      className="transition-all duration-300"
                    />
                  );
                })}

                {/* Line (Total Transactions) */}
                <polyline
                  points={linePoints}
                  fill="none"
                  stroke="#F97316"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="drop-shadow-sm"
                />

                {/* Line Dots */}
                {lineData.map((val, i) => {
                  const cx = paddingLeft + (i * colWidth) + (colWidth / 2);
                  const y = getY(val);
                  const isHovered = activeTooltip?.index === i;
                  return (
                    <circle
                      key={`dot-${i}`}
                      cx={cx}
                      cy={y}
                      r={isHovered ? "6" : "4.5"} // Enlarges on hover
                      fill={isHovered ? "#FFFFFF" : "#F97316"}
                      stroke="#F97316"
                      strokeWidth={isHovered ? "3" : "1.5"}
                      className="transition-all duration-200"
                    />
                  );
                })}

                {/* X-Axis Month Labels */}
                {chartLabels.map((label, i) => {
                  const cx = paddingLeft + (i * colWidth) + (colWidth / 2);
                  const isHovered = activeTooltip?.index === i;
                  return (
                    <text 
                      key={`label-${i}`} 
                      x={cx} 
                      y={svgHeight - 5} 
                      textAnchor="middle" 
                      fontSize="12" 
                      fill={isHovered ? "#008236" : "#6B7280"} 
                      fontWeight={isHovered ? "700" : "500"}
                      className="transition-colors"
                    >
                      {label}
                    </text>
                  );
                })}

                {/* INTERACTIVE HITBOXES (Top Layer) */}
                {chartLabels.map((label, i) => {
                  const xPos = paddingLeft + (i * colWidth);
                  return (
                    <rect
                      key={`hitbox-${i}`}
                      x={xPos}
                      y={0}
                      width={colWidth}
                      height={svgHeight}
                      fill="transparent"
                      className="cursor-pointer"
                      onMouseEnter={() => setActiveTooltip({
                        index: i,
                        label,
                        units: barData[i],
                        trans: lineData[i],
                        xPercentage: ((xPos + colWidth / 2) / svgWidth) * 100
                      })}
                      onMouseLeave={() => setActiveTooltip(null)}
                      // For mobile touch
                      onTouchStart={() => setActiveTooltip({
                        index: i,
                        label,
                        units: barData[i],
                        trans: lineData[i],
                        xPercentage: ((xPos + colWidth / 2) / svgWidth) * 100
                      })}
                    />
                  );
                })}
              </svg>

              {/* FLOATING HTML TOOLTIP */}
              {activeTooltip && (
                <div 
                  className="absolute bottom-[80%] pointer-events-none transform -translate-x-1/2 bg-[#0f172a] text-white px-4 py-3 rounded-xl shadow-xl border border-gray-700/50 min-w-[140px] z-50 transition-all duration-150"
                  style={{ left: `${activeTooltip.xPercentage}%` }}
                >
                  <p className="text-xs text-gray-400 font-semibold mb-2 uppercase tracking-wider">{activeTooltip.label} Metrics</p>
                  <div className="flex justify-between items-center mb-1 gap-4">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-[#008236]"></div>
                      <span className="text-xs text-gray-200">Units Sold</span>
                    </div>
                    <span className="text-sm font-bold">{activeTooltip.units}</span>
                  </div>
                  <div className="flex justify-between items-center gap-4">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-[#F97316]"></div>
                      <span className="text-xs text-gray-200">Transactions</span>
                    </div>
                    <span className="text-sm font-bold">{activeTooltip.trans}</span>
                  </div>
                  {/* Tooltip Triangle Pointer */}
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 border-4 border-transparent border-t-[#0f172a]"></div>
                </div>
              )}
            </div>

            <div className="flex justify-center gap-8 mt-6">
              <div className="flex items-center gap-2 text-[12px] font-bold text-gray-500">
                <div className="w-6 h-3 bg-[#006B2D] rounded-sm"></div> Units Sold
              </div>
              <div className="flex items-center gap-2 text-[12px] font-bold text-gray-500">
                <div className="w-6 h-1 bg-[#F97316] rounded-sm"></div> Total Transactions
              </div>
            </div>
          </div>

          {/* Recent Platform Alerts */}
          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-gray-900">Recent Orders</h3>
              <span className="text-[10px] font-bold text-[#008236] bg-[#E6F2EB] px-2 py-0.5 rounded">LIVE</span>
            </div>
            <div className="space-y-6 overflow-y-auto max-h-[300px] pr-2">
              {orders.slice(0, 4).map(order => (
                <AlertItem 
                  key={order.docId}
                  icon={order.status === 'pending' ? <AlertCircle className="w-4 h-4 text-amber-500" /> : <CheckCircle2 className="w-4 h-4 text-[#008236]" />}
                  title={order.item?.name || 'Unknown Item'}
                  time={order.date || 'Just now'}
                  desc={`${order.buyer?.name || 'User'} - ${order.status.toUpperCase()}`}
                />
              ))}
              {orders.length === 0 && <p className="text-sm text-gray-500">No recent orders found.</p>}
            </div>
          </div>
        </div>

        {/* Section: Material Composition & Lifecycle */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Dynamic Pie Chart */}
          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-1">Material Composition</h3>
            <p className="text-xs text-gray-400 mb-8">Traded categories distribution</p>
            
            <div className="flex flex-col items-center">
              <div 
                className="relative w-44 h-44 rounded-full flex items-center justify-center shadow-inner"
                style={{ background: totalOrders > 0 ? conicGradient : '#f3f4f6' }}
              >
                <div className="absolute w-32 h-32 bg-white rounded-full flex items-center justify-center">
                   <div className="text-center">
                    <span className="text-2xl font-bold text-gray-900">{totalOrders}</span>
                    <p className="text-[10px] text-[#008236] font-bold uppercase">Orders</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-8 w-full">
                {pieData.map((data, idx) => (
                  <LegendItem 
                    key={idx} 
                    customColor={data.color} 
                    label={data.label} 
                    percent={`${data.percentage}%`} 
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Diagram */}
          <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-1">Transaction Flow Diagram</h3>
            <p className="text-xs text-gray-400 mb-12">Visual path from listing to successful trade diversion</p>
            
            <div className="relative flex items-center justify-between px-4 h-40">
              <div className="absolute top-1/2 left-0 w-full h-0.5 bg-[#E6F2EB] -translate-y-1/2 -z-0"></div>
              
              <DiagramStep icon={<Package />} label="Listing" color="text-[#008236]" bg="bg-[#E6F2EB]" />
              <ArrowRight className="text-[#008236]/30 w-5 h-5 z-10" />
              <DiagramStep icon={<Search />} label="Match" color="text-[#008236]" bg="bg-[#E6F2EB]" />
              <ArrowRight className="text-[#008236]/30 w-5 h-5 z-10" />
              <DiagramStep icon={<Wallet />} label="Escrow" color="text-[#008236]" bg="bg-[#E6F2EB]" />
              <ArrowRight className="text-[#008236]/30 w-5 h-5 z-10" />
              <DiagramStep icon={<CheckCircle2 />} label="Verified" color="text-[#008236]" bg="bg-[#E6F2EB]" />
            </div>
            
            <div className="mt-8 bg-[#F3F7F5] rounded-xl p-4 flex items-center gap-4 border border-[#008236]/5">
              <div className="p-2 bg-white rounded-lg shadow-sm border border-[#008236]/10">
                <Leaf className="w-4 h-4 text-[#008236]" />
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">
                <span className="font-bold text-[#008236]">Eco-Insights:</span> 82% of escrowed trades reduce landfill waste by an average of 1.2 tons per transaction.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// Helper Components
const StatCard = ({ icon, label, value, trend, isNegative }) => (
  <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:border-[#008236]/20 transition-all group">
    <div className="flex justify-between items-start mb-4">
      <div className="p-2 bg-[#F3F7F5] rounded-lg group-hover:bg-[#E6F2EB] transition-colors">{icon}</div>
      <span className={`text-[11px] font-bold px-2 py-0.5 rounded ${isNegative ? 'text-red-600 bg-red-50' : 'text-[#008236] bg-[#E6F2EB]'}`}>
        {trend}
      </span>
    </div>
    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{label}</p>
    <h3 className="text-2xl font-bold text-gray-900 mt-1">{value}</h3>
  </div>
);

const AlertItem = ({ icon, title, time, desc }) => (
  <div className="flex gap-3 items-start hover:bg-[#F3F7F5]/50 p-2 -mx-2 rounded-lg transition-colors">
    <div className="mt-0.5">{icon}</div>
    <div className="flex-1">
      <div className="flex justify-between items-center">
        <h4 className="text-sm font-bold text-gray-900 truncate pr-2 max-w-[150px]">{title}</h4>
        <span className="text-[10px] font-bold text-gray-400 shrink-0">{time}</span>
      </div>
      <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">{desc}</p>
    </div>
  </div>
);

const LegendItem = ({ customColor, label, percent }) => (
  <div className="flex items-center justify-between p-1">
    <div className="flex items-center gap-2">
      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: customColor }}></div>
      <span className="text-[11px] text-gray-500 font-semibold uppercase truncate max-w-[60px]">{label}</span>
    </div>
    <span className="text-xs font-bold text-gray-900">{percent}</span>
  </div>
);

const DiagramStep = ({ icon, label, color, bg }) => (
  <div className="flex flex-col items-center gap-3 z-10 group">
    <div className={`w-12 h-12 ${bg} ${color} rounded-2xl flex items-center justify-center shadow-sm border border-white group-hover:scale-110 transition-transform`}>
      {React.cloneElement(icon, { size: 20 })}
    </div>
    <span className="text-[10px] font-bold text-[#008236] uppercase tracking-tighter">{label}</span>
  </div>
);