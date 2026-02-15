import React from 'react';
import { Save, User, Shield, Bell, Lock } from 'lucide-react';

export default function AdminSettings() {
  return (
    <div className="flex-1 bg-gray-50 min-h-screen font-sans">
      {/* Simple Header */}
      <header className="bg-white border-b border-gray-200 px-8 py-6 flex justify-between items-center">
        <h1 className="text-xl font-bold text-gray-800">System Settings</h1>
        <button className="flex items-center gap-2 bg-[#008236] text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-green-700 transition-colors">
          <Save size={18} /> Save Changes
        </button>
      </header>

      <main className="p-8 max-w-3xl">
        <div className="space-y-6">
          
          {/* Section: Profile */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-6 text-[#008236]">
              <User size={20} />
              <h2 className="text-base font-bold text-gray-800">Admin Profile</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-gray-500">Full Name</label>
                <input type="text" defaultValue="Marcus Chen" className="border border-gray-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-[#008236] outline-none" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-gray-500">Email Address</label>
                <input type="email" defaultValue="marcus@recircle.com" className="border border-gray-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-[#008236] outline-none" />
              </div>
            </div>
          </div>

          {/* Section: Security */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-6 text-[#008236]">
              <Shield size={20} />
              <h2 className="text-base font-bold text-gray-800">Security</h2>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm font-bold text-gray-700">Two-Factor Authentication</p>
                  <p className="text-xs text-gray-500">Enable 2FA for extra login security.</p>
                </div>
                <input type="checkbox" className="w-5 h-5 accent-[#008236]" defaultChecked />
              </div>
              
              <div className="pt-4 border-t border-gray-100">
                <button className="text-sm font-bold text-[#008236] hover:underline">
                  Change Password
                </button>
              </div>
            </div>
          </div>

          {/* Section: Notifications */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-6 text-[#008236]">
              <Bell size={20} />
              <h2 className="text-base font-bold text-gray-800">Notifications</h2>
            </div>

            <div className="space-y-3">
              <label className="flex items-center gap-3">
                <input type="checkbox" className="w-4 h-4 accent-[#008236]" defaultChecked />
                <span className="text-sm text-gray-600">Email me about new flagged items</span>
              </label>
              <label className="flex items-center gap-3">
                <input type="checkbox" className="w-4 h-4 accent-[#008236]" />
                <span className="text-sm text-gray-600">Weekly platform activity report</span>
              </label>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}