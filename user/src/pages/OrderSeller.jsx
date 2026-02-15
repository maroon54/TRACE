import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar'; 
import { 
  Search, 
  Bell, 
  Settings, 
  Truck, 
  CheckCircle, 
  Clock, 
  Download,
  Eye,
  MoreVertical,
  Package 
} from 'lucide-react';

const initialOrders = [
  {
    id: "#ORD-7821",
    customer: "Global Fabrications",
    customerInitials: "GF",
    customerColor: "bg-blue-100 text-blue-700",
    date: "Oct 24, 2023",
    items: "Aluminum Scrap (Grade A)",
    condition: "green",
    weight: "500 kg",
    amount: "₱65,000.00",
    status: "Pending",
    payment: "Paid"
  },
  {
    id: "#ORD-7820",
    customer: "Nexus Polymers",
    customerInitials: "NP",
    customerColor: "bg-indigo-100 text-indigo-700",
    date: "Oct 23, 2023",
    items: "PET Flakes - Clear",
    condition: "yellow",
    weight: "1.2 Tons",
    amount: "₱54,000.00",
    status: "Processing",
    payment: "Pending"
  },
  {
    id: "#ORD-7819",
    customer: "Bio-Tech Indus",
    customerInitials: "BT",
    customerColor: "bg-purple-100 text-purple-700",
    date: "Oct 22, 2023",
    items: "Industrial Cardboard",
    condition: "orange",
    weight: "850 kg",
    amount: "₱12,750.00",
    status: "Shipped",
    payment: "Paid"
  },
  {
    id: "#ORD-7818",
    customer: "EcoBuild Materials",
    customerInitials: "EM",
    customerColor: "bg-[#008236]/10 text-[#008236]",
    date: "Oct 21, 2023",
    items: "HDPE Pellets",
    condition: "green",
    weight: "200 kg",
    amount: "₱9,000.00",
    status: "Delivered",
    payment: "Paid"
  }
];

export default function OrderSeller() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('All');

  const filteredOrders = activeTab === 'All' 
    ? initialOrders 
    : initialOrders.filter(order => order.status === activeTab);

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      
      {/* --- REPLACED SIDEBAR --- */}
      <Sidebar />

      {/* --- MAIN CONTENT AREA --- */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input type="text" placeholder="Search order ID, customer..." className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#008236] focus:bg-white transition-all" />
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4">
              <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-colors"><Bell size={20} /></button>
              <button onClick={() => navigate('/profile')} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-colors"><Settings size={20} /></button>
            </div>
            <div className="h-6 w-px bg-slate-200"></div>
            <button onClick={() => navigate('/profile')} className="flex items-center gap-3 pl-2 hover:bg-slate-50 p-2 rounded-lg transition-colors text-left">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-900">Eco Corp Ltd.</p>
                <p className="text-xs text-[#008236] font-semibold bg-[#008236]/10 px-2 py-0.5 rounded-full inline-block">Verified Seller</p>
              </div>
              <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=100&h=100&q=80" alt="Profile" className="w-10 h-10 rounded-full border-2 border-slate-200 object-cover" />
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 bg-slate-50">
          <div className="max-w-7xl mx-auto space-y-6">
            
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Order Management</h2>
                <p className="text-slate-500 mt-1">Track and manage your incoming orders.</p>
              </div>
              <button className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-50 transition-colors shadow-sm">
                <Download size={16} /> Export CSV
              </button>
            </div>

            {/* --- QUICK STATS ROW --- */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <OrderStat label="Pending Approval" value="12" icon={<Clock size={20} className="text-amber-600" />} bg="bg-amber-50" />
              <OrderStat label="Ready to Ship" value="5" icon={<Package size={20} className="text-[#008236]" />} bg="bg-[#008236]/10" />
              <OrderStat label="In Transit" value="8" icon={<Truck size={20} className="text-indigo-600" />} bg="bg-indigo-50" />
              <OrderStat label="Completed" value="1,240" icon={<CheckCircle size={20} className="text-slate-600" />} bg="bg-slate-100" />
            </div>

            {/* Main Table Card */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="flex items-center gap-6 px-6 border-b border-slate-200">
                {['All', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map((tab) => (
                  <button key={tab} onClick={() => setActiveTab(tab)} className={`py-4 text-sm font-medium border-b-2 transition-colors ${activeTab === tab ? 'border-[#008236] text-[#008236]' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>
                    {tab}
                  </button>
                ))}
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-bold tracking-wider">
                    <tr>
                      <th className="px-6 py-4">Order ID</th>
                      <th className="px-6 py-4">Customer</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Amount</th>
                      <th className="px-6 py-4">Items & Condition</th>
                      <th className="px-6 py-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-slate-50 transition-colors group">
                        <td className="px-6 py-4">
                          <span className="font-bold text-slate-900">{order.id}</span>
                          <div className="text-xs text-slate-400 mt-0.5">{order.date}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${order.customerColor}`}>{order.customerInitials}</div>
                            <span className="text-sm font-medium text-slate-900">{order.customer}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <StatusBadge status={order.status} />
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm font-bold text-slate-900">{order.amount}</div>
                          <div className={`text-[10px] font-bold uppercase ${order.payment === 'Paid' ? 'text-[#008236]' : 'text-amber-600'}`}>{order.payment}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2 mb-1">
                            <ConditionDot condition={order.condition} />
                            <span className="text-sm font-semibold text-slate-800">{order.items}</span>
                          </div>
                          <span className="text-xs text-slate-500 ml-5">{order.weight}</span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button className="p-1.5 text-slate-400 hover:text-[#008236] bg-slate-100 rounded"><Eye size={16} /></button>
                            <button className="p-1.5 text-slate-400 hover:text-slate-900 bg-slate-100 rounded"><MoreVertical size={16} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// --- HELPER COMPONENTS ---

function ConditionDot({ condition }) {
  const colors = {
    green: 'bg-green-500',
    yellow: 'bg-yellow-400',
    orange: 'bg-orange-500',
    red: 'bg-red-600'
  };
  return <div className={`w-3 h-3 rounded-full ${colors[condition] || 'bg-slate-300'} border-2 border-white shadow-sm`} title={`Condition: ${condition}`} />;
}

function OrderStat({ label, value, icon, bg }) {
  return (
    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${bg}`}>{icon}</div>
      <div>
        <div className="text-2xl font-bold text-slate-900">{value}</div>
        <div className="text-xs font-medium text-slate-500">{label}</div>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    'Pending': 'bg-amber-100 text-amber-700',
    'Processing': 'bg-blue-100 text-blue-700', 
    'Shipped': 'bg-indigo-100 text-indigo-700',
    'Delivered': 'bg-[#008236]/10 text-[#008236]',
    'Cancelled': 'bg-slate-100 text-slate-500 line-through'
  };
  return <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${styles[status]}`}>{status}</span>;
}