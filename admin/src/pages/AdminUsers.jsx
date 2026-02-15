import React from 'react';
import { Search, Plus, Edit2, Trash2, Shield, Mail } from 'lucide-react';

export default function AdminUsers() {
  const users = [
    { id: 1, name: 'Marcus Chen', email: 'marcus@recircle.com', role: 'Super Admin', date: 'Jan 12, 2024', status: 'Active' },
    { id: 2, name: 'Sarah Jenkins', email: 'sarah.j@green.org', role: 'Moderator', date: 'Feb 05, 2024', status: 'Active' },
    { id: 3, name: 'Alex Thompson', email: 'alex@industry.com', role: 'User', date: 'Mar 10, 2024', status: 'Inactive' },
    { id: 4, name: 'Bella Rivera', email: 'bella@eco.ph', role: 'User', date: 'Mar 15, 2024', status: 'Active' },
  ];

  return (
    <div className="flex flex-col flex-1 bg-[#F9FBFA] min-h-screen font-sans antialiased">
      {/* Header Area */}
      <header className="flex items-center justify-between px-10 py-5 bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="flex-1 max-w-xl relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search users..." 
            className="w-full bg-[#F3F7F5] border-none rounded-lg py-2.5 pl-11 pr-4 text-sm focus:ring-2 focus:ring-[#008236]/20 transition-all"
          />
        </div>
        <button className="ml-8 bg-[#008236] text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#00682b] transition-all shadow-sm flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add User
        </button>
      </header>

      <main className="p-10">
        {/* Centered Title Section */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">User Management</h1>
          <p className="text-sm text-gray-500 mt-2 max-w-md mx-auto">
            Monitor and manage access for the ReCircle community.
          </p>
          <div className="mt-4 w-16 h-1 bg-[#008236] mx-auto rounded-full opacity-20"></div>
        </div>

        {/* Users Table */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden max-w-6xl mx-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F3F7F5] border-b border-gray-100">
                <th className="px-6 py-5 text-[11px] font-bold text-[#008236] uppercase tracking-wider">User Account</th>
                <th className="px-6 py-5 text-[11px] font-bold text-[#008236] uppercase tracking-wider">Access Level</th>
                <th className="px-6 py-5 text-[11px] font-bold text-[#008236] uppercase tracking-wider">Registration</th>
                <th className="px-6 py-5 text-[11px] font-bold text-[#008236] uppercase tracking-wider">Status</th>
                <th className="px-6 py-5 text-[11px] font-bold text-[#008236] uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-[#F3F7F5]/30 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-[#008236] font-bold text-sm shadow-sm">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900 group-hover:text-[#008236] transition-colors">{user.name}</p>
                        <p className="text-[11px] text-gray-400">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5">
                      <Shield className="w-3.5 h-3.5 text-gray-400" />
                      <span className="text-sm text-gray-600 font-medium">{user.role}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs text-gray-400 font-medium">
                    {user.date}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      user.status === 'Active' 
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' 
                        : 'bg-gray-50 text-gray-500 border border-gray-100'
                    }`}>
                      <span className={`w-1 h-1 rounded-full mr-1.5 ${user.status === 'Active' ? 'bg-emerald-500' : 'bg-gray-400'}`}></span>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
                      <button className="p-2 text-gray-400 hover:text-[#008236] hover:bg-[#E6F2EB] rounded-lg transition-colors" title="Edit User">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Delete User">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}