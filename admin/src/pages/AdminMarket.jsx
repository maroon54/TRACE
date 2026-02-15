import React from 'react';
import { Search, Filter, CheckCircle, XCircle, Eye, AlertTriangle, ShieldCheck, Clock, Flag } from 'lucide-react';

export default function AdminMarket() {
  const listings = [
    { id: 'LST-4401', item: 'Industrial Copper Scrap', seller: 'MetalRecycle Co.', date: 'Oct 24, 2024', status: 'Pending', risk: 'Low' },
    { id: 'LST-4402', item: 'Bulk Mixed Plastics', seller: 'OceanClean Ltd', date: 'Oct 25, 2024', status: 'Flagged', risk: 'High' },
    { id: 'LST-4403', item: 'Corrugated Cardboard', seller: 'EcoPackaging', date: 'Oct 25, 2024', status: 'Pending', risk: 'Low' },
    { id: 'LST-4404', item: 'Used Lithium Batteries', seller: 'PowerUp Systems', date: 'Oct 26, 2024', status: 'Pending', risk: 'Medium' },
  ];

  return (
    <div className="flex flex-col flex-1 bg-[#F9FBFA] min-h-screen font-sans antialiased">
      {/* Header */}
      <header className="flex items-center justify-between px-10 py-5 bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="flex-1 max-w-xl relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search listings, materials, or sellers..." 
            className="w-full bg-[#F3F7F5] border-none rounded-lg py-2.5 pl-11 pr-4 text-sm focus:ring-2 focus:ring-[#008236]/20 transition-all"
          />
        </div>
        <div className="flex items-center gap-3 ml-8">
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-gray-600 bg-white border border-gray-200 rounded-lg hover:border-[#008236] hover:text-[#008236] transition-all">
            <Filter className="w-4 h-4" /> Advanced Filter
          </button>
        </div>
      </header>

      <main className="p-10">
        {/* Centered Title Section */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Marketplace Moderation</h1>
          <p className="text-sm text-gray-500 mt-2 max-w-lg mx-auto">
            Review and verify incoming listings to maintain a safe and sustainable circular economy.
          </p>
          <div className="mt-4 w-16 h-1 bg-[#008236] mx-auto rounded-full opacity-20"></div>
        </div>

        {/* Quick Filter Tabs */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <button className="px-5 py-2 rounded-full bg-[#008236] text-white text-xs font-bold shadow-sm shadow-[#008236]/20">All Listings</button>
          <button className="px-5 py-2 rounded-full bg-white border border-gray-100 text-gray-500 text-xs font-bold hover:bg-[#F3F7F5] transition-colors flex items-center gap-2">
            <Clock className="w-3.5 h-3.5" /> Pending Approval
          </button>
          <button className="px-5 py-2 rounded-full bg-white border border-gray-100 text-gray-500 text-xs font-bold hover:bg-[#F3F7F5] transition-colors flex items-center gap-2">
            <Flag className="w-3.5 h-3.5" /> Flagged
          </button>
        </div>

        {/* Listings Table */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden max-w-6xl mx-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F3F7F5] border-b border-gray-100">
                <th className="px-6 py-5 text-[11px] font-bold text-[#008236] uppercase tracking-wider">Material Details</th>
                <th className="px-6 py-5 text-[11px] font-bold text-[#008236] uppercase tracking-wider">Seller Entity</th>
                <th className="px-6 py-5 text-[11px] font-bold text-[#008236] uppercase tracking-wider">Risk Profile</th>
                <th className="px-6 py-5 text-[11px] font-bold text-[#008236] uppercase tracking-wider">Status</th>
                <th className="px-6 py-5 text-[11px] font-bold text-[#008236] uppercase tracking-wider text-right">Moderation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {listings.map((item) => (
                <tr key={item.id} className="hover:bg-[#F3F7F5]/30 transition-colors group">
                  <td className="px-6 py-5">
                    <div>
                      <p className="text-sm font-bold text-gray-900 group-hover:text-[#008236] transition-colors">{item.item}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] text-gray-400 font-mono bg-gray-50 px-1.5 py-0.5 rounded border border-gray-100">{item.id}</span>
                        <span className="text-[10px] text-gray-400 font-medium">{item.date}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <p className="text-sm text-gray-600 font-medium">{item.seller}</p>
                  </td>
                  <td className="px-6 py-5">
                    <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border ${
                      item.risk === 'High' ? 'bg-red-50 text-red-600 border-red-100' : 
                      item.risk === 'Medium' ? 'bg-amber-50 text-amber-600 border-amber-100' : 
                      'bg-emerald-50 text-[#008236] border-emerald-100'
                    }`}>
                      <AlertTriangle className="w-3 h-3" />
                      <span className="text-[11px] font-bold">{item.risk}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${
                      item.status === 'Flagged' 
                        ? 'bg-red-100 text-red-700 border-red-200' 
                        : 'bg-[#E6F2EB] text-[#008236] border-[#008236]/10'
                    }`}>
                      {item.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0">
                      <button className="p-2 text-gray-400 hover:text-[#008236] hover:bg-[#E6F2EB] rounded-lg transition-colors" title="Review Content">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors" title="Approve Listing">
                        <CheckCircle className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Reject / Flag">
                        <XCircle className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* System Guidance Footer */}
        <div className="mt-8 max-w-6xl mx-auto bg-white p-4 rounded-xl border border-gray-100 flex items-center gap-4">
          <div className="w-10 h-10 bg-[#E6F2EB] rounded-lg flex items-center justify-center text-[#008236]">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <p className="text-xs text-gray-500 leading-relaxed">
            <span className="font-bold text-gray-900">Moderator Tip:</span> Listings marked as <span className="text-red-600 font-bold">High Risk</span> usually involve hazardous materials (batteries, chemicals). Please ensure the seller has provided the necessary disposal permits before approving.
          </p>
        </div>
      </main>
    </div>
  );
}