import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Recycle, User, Shield, Bell, Blocks, Briefcase, 
  LayoutGrid, CheckCircle2, Leaf, LogOut, Camera, ChevronRight 
} from 'lucide-react';
// IMPORT USEAUTH DARI
import { useAuth } from '../AuthContext';

// IMPORT YOUR LOGO HERE
import logo from '../assets/logo.png';

export default function Profile() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Personal Info');

  // Kuhaon nato ang currentUser ug logout function gikan sa AuthContext
  const { currentUser, logout } = useAuth();

  // GI-UPDATE: Kani nga logic parehas gyud sa imong Marketplace/Seller aron match ang pangalan!
  const getUserDisplayName = () => {
    if (currentUser?.displayName) return currentUser.displayName;
    if (!currentUser?.email) return 'User';
    
    const emailName = currentUser.email.split('@')[0];
    // Ilisan ang mga dots, underscores, ug hyphens og space, unya i-capitalize kada word
    return emailName
      .replace(/[._-]/g, ' ')
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const displayName = getUserDisplayName();
  const userEmail = currentUser?.email || '';

  const handleLogOut = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error("Failed to log out", error);
    }
  };

  const menuItems = [
    { name: 'Overview', icon: LayoutGrid },
    { name: 'Personal Info', icon: User },
    { name: 'Login & Security', icon: Shield },
    { name: 'Notifications', icon: Bell },
    { name: 'Integrations', icon: Blocks },
    { name: 'Business Settings', icon: Briefcase },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'Overview':
        return (
          <div className="animate-fadeIn">
            <p className="text-sm text-gray-500 mb-8">A quick glance at your account status.</p>
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-gray-900">Profile Completion</h3>
                <span className="text-green-700 font-bold text-sm">85%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2.5">
                <div className="bg-green-600 h-2.5 rounded-full" style={{ width: '85%' }}></div>
              </div>
              <p className="text-sm text-gray-500 mt-4 flex items-center">
                <CheckCircle2 className="w-4 h-4 mr-2 text-green-600" /> Account Verified
              </p>
            </div>
          </div>
        );

      case 'Personal Info':
        return (
          <div className="animate-fadeIn">
            <p className="text-sm text-gray-500 mb-8">Update your personal and contact details here.</p>
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name / Company Name</label>
                <input type="text" defaultValue={displayName} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none shadow-sm" />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                <input type="email" defaultValue={userEmail} disabled className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm bg-gray-50 text-gray-500 outline-none shadow-sm cursor-not-allowed" />
                <p className="text-xs text-gray-400 mt-1">Email is linked to your account.</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                <input type="tel" placeholder="+63 912 345 6789" className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none shadow-sm" />
              </div>
              
              <div className="pt-8 flex justify-end space-x-4 border-t border-gray-200">
                <button type="button" className="px-5 py-2.5 text-sm font-bold text-gray-600 hover:text-gray-900 transition">Cancel</button>
                <button type="button" className="px-5 py-2.5 text-sm font-bold text-white bg-green-700 rounded-lg hover:bg-green-800 transition shadow-sm">Save Changes</button>
              </div>
            </form>
          </div>
        );

      case 'Login & Security':
        return (
          <div className="animate-fadeIn">
            <p className="text-sm text-gray-500 mb-8">Manage your password and secure your account.</p>
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-6">
              <div>
                <h3 className="font-bold text-gray-900 mb-4 text-sm">Change Password</h3>
                <div className="space-y-3">
                    <input type="password" placeholder="Current Password" className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm outline-none focus:border-green-600" />
                    <input type="password" placeholder="New Password" className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm outline-none focus:border-green-600" />
                </div>
                <button className="px-4 py-2 bg-green-700 text-white rounded-lg text-sm font-bold mt-4">Update Password</button>
              </div>
            </div>
          </div>
        );

      case 'Notifications':
        return (
          <div className="animate-fadeIn">
            <p className="text-sm text-gray-500 mb-8">Control email and in-app alerts.</p>
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-6">
              <div className="space-y-3">
                <label className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Order Updates</p>
                    <p className="text-xs text-gray-500">Get notified when order status changes.</p>
                  </div>
                  <input type="checkbox" defaultChecked className="w-5 h-5 accent-green-700" />
                </label>
                <label className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">New Messages</p>
                    <p className="text-xs text-gray-500">Emails for new messages from sellers/buyers.</p>
                  </div>
                  <input type="checkbox" defaultChecked className="w-5 h-5 accent-green-700" />
                </label>
              </div>
              <div className="pt-4 border-t border-gray-100 flex justify-end">
                <button type="button" className="px-5 py-2.5 text-sm font-bold text-white bg-green-700 rounded-lg hover:bg-green-800 transition shadow-sm">Save Preferences</button>
              </div>
            </div>
          </div>
        );

      case 'Integrations':
        return (
          <div className="animate-fadeIn">
            <p className="text-sm text-gray-500 mb-8">Connect external tools and services.</p>
            <div className="grid gap-6">
              <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex items-center justify-between">
                <div>
                  <p className="font-bold text-gray-900">Zapier</p>
                  <p className="text-sm text-gray-500">Automate workflows with 5,000+ apps.</p>
                </div>
                <button className="px-4 py-2 text-sm font-bold rounded-lg border border-gray-300 hover:bg-gray-50">Connect</button>
              </div>
            </div>
          </div>
        );

      case 'Business Settings':
        return (
          <div className="animate-fadeIn">
            <p className="text-sm text-gray-500 mb-8">Manage company profile and compliance details.</p>
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Registered Company Name</label>
                <input type="text" defaultValue={displayName} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none shadow-sm" />
              </div>
              <div className="pt-8 flex justify-end space-x-4 border-t border-gray-200">
                <button type="button" className="px-5 py-2.5 text-sm font-bold text-gray-600 hover:text-gray-900 transition">Cancel</button>
                <button type="button" className="px-5 py-2.5 text-sm font-bold text-white bg-green-700 rounded-lg hover:bg-green-800 transition shadow-sm">Save Business Info</button>
              </div>
            </form>
          </div>
        );

      default:
        return (
          <div className="py-20 text-center text-gray-400">
            <p>Content for {activeTab} is coming soon.</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#fcfcfc] font-sans text-gray-900">
      
      {/* Top Navbar - UPDATED WITH LOGO */}
      <header className="flex items-center justify-between px-8 py-3 bg-white border-b border-gray-200 sticky top-0 z-20">
        <div className="flex items-center space-x-10">
          <Link to="/marketplace" className="flex items-center cursor-pointer">
            {/* Updated h-12 to make the logo bigger */}
            <img src={logo} alt="Company Logo" className="h-20 w-auto object-contain" />
          </Link>
          <nav className="hidden lg:flex space-x-8 text-sm font-semibold text-gray-500">
            <Link to="/marketplace" className="hover:text-gray-900">Marketplace</Link>
            <Link to="/orders" className="hover:text-gray-900">Orders</Link>
            <Link to="/reviews" className="hover:text-gray-900">Reviews</Link>
            <Link to="/profile" className="text-green-700">Profile</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-[1200px] mx-auto py-10 px-6 flex flex-col md:flex-row gap-12">
        
        {/* Sidebar */}
        <aside className="w-full md:w-[300px] flex-shrink-0">
          
          {/* User Profile Area */}
          <div className="flex items-center space-x-4 mb-10 px-2">
            <div className="relative group cursor-pointer">
              {/* Dynamic Avatar Base on Name */}
              {currentUser?.photoURL ? (
                <img 
                  src={currentUser.photoURL}
                  alt={displayName} 
                  className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md transition group-hover:brightness-75" 
                />
              ) : (
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold text-2xl border-2 border-white shadow-md group-hover:brightness-95 transition">
                  {displayName.charAt(0)}
                </div>
              )}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <Camera className="w-5 h-5 text-white" />
              </div>
              <div className="absolute -bottom-1 -right-1 bg-blue-500 border-2 border-white rounded-full p-1">
                 <CheckCircle2 className="w-3 h-3 text-white" />
              </div>
            </div>
            <div>
              {/* DYNAMIC NAME UG EMAIL DARI SA SIDEBAR */}
              <h3 className="font-bold text-gray-900 text-lg leading-tight">{displayName}</h3>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-wider truncate w-32" title={userEmail}>
                {userEmail}
              </p>
            </div>
          </div>

          <nav className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.name;
              return (
                <button
                  key={item.name}
                  onClick={() => setActiveTab(item.name)}
                  className={`w-full flex items-center px-4 py-3 text-sm rounded-xl transition-all duration-200 ${
                    isActive 
                      ? 'font-bold text-green-800 bg-green-50 shadow-sm' 
                      : 'font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <Icon className={`w-5 h-5 mr-3 ${isActive ? 'text-green-700' : 'text-gray-400'}`} />
                  {item.name}
                </button>
              );
            })}
          </nav>
          
          <div className="mt-10 px-4 border-t border-gray-100 pt-6">
            <button 
              onClick={handleLogOut}
              className="flex items-center text-sm font-bold text-gray-400 hover:text-red-600 transition"
            >
              <LogOut className="w-4 h-4 mr-2" /> Sign out
            </button>
          </div>
        </aside>

        {/* Content Area */}
        <div className="flex-1 max-w-[650px]">
          <h1 className="text-3xl font-black text-gray-900 tracking-tight mb-2">Settings</h1>
          <div className="h-1.5 w-10 bg-green-600 rounded-full mb-10"></div>
          {renderContent()}
        </div>
      </main>
    </div>
  );
}