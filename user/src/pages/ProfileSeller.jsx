import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar'; 
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Shield, 
  LogOut, 
  X, 
  Camera, 
  Lock 
} from 'lucide-react';
// 1. IMPORT USEAUTH DARI
import { useAuth } from '../AuthContext'; 

export default function ProfileSeller() {
  const navigate = useNavigate();
  
  // 2. Kuhaon nato ang currentUser ug logout function gikan sa AuthContext
  const { currentUser, logout } = useAuth();

  // 3. Logic para makuha ang saktong format sa pangalan (Parehas sa Seller1)
  const getUserDisplayName = () => {
    if (currentUser?.displayName) return currentUser.displayName;
    if (!currentUser?.email) return 'Seller';
    
    const emailName = currentUser.email.split('@')[0];
    return emailName
      .replace(/[._-]/g, ' ')
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  // 4. PROFILE STATE (Gi-set nato og initial values)
  const [profileData, setProfileData] = useState({
    name: "Loading...",
    type: "Premium Recyclables Supplier",
    email: "Loading...",
    phone: "+63 917 123 4567",
    location: "Cebu City, Philippines",
    // Fallback image kung walay profile picture ang user
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=4&w=200&h=200&q=80"
  });

  // 5. I-update ang profileData inig load sa currentUser gikan sa Firebase
  useEffect(() => {
    if (currentUser) {
      setProfileData(prev => ({
        ...prev,
        name: getUserDisplayName(),
        email: currentUser.email || '',
        image: currentUser.photoURL || prev.image // Kung naay photoURL ang auth, gamiton to
      }));
    }
  }, [currentUser]);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isPassModalOpen, setIsPassModalOpen] = useState(false);

  const handleSaveProfile = (newData) => {
    setProfileData(newData);
    setIsEditModalOpen(false);
  };

  const handleSavePassword = (passwords) => {
    console.log("Password updated", passwords);
    setIsPassModalOpen(false);
    alert("Password updated successfully!");
  };

  // 6. UPDATED: Sakto nga LogOut function padulong sa Firebase
  const handleLogOut = async () => {
    try {
      await logout(); // I-clear ang session sa Firebase
      navigate('/login');
    } catch (error) {
      console.error("Failed to log out", error);
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      
      {/* --- REPLACED SIDEBAR --- */}
      <Sidebar />

      {/* --- MAIN PROFILE CONTENT --- */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8">
          <h2 className="text-xl font-bold text-slate-800">Account Settings</h2>
          <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-900">{profileData.name}</p>
                <p className="text-xs text-[#008236] font-semibold bg-[#008236]/10 px-2 py-0.5 rounded-full inline-block">Verified Seller</p>
              </div>
              <img src={profileData.image} alt="Avatar" className="w-10 h-10 rounded-full border-2 border-slate-200 object-cover" />
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 bg-slate-50">
          <div className="max-w-4xl mx-auto space-y-6">
            
            {/* Profile Card */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="h-32 bg-gradient-to-r from-[#008236] to-green-400"></div>
              <div className="px-8 pb-8">
                <div className="relative flex justify-between items-end -mt-12 mb-6">
                  <img 
                    src={profileData.image} 
                    alt="Profile Big" 
                    className="w-24 h-24 rounded-xl border-4 border-white shadow-md bg-white object-cover"
                  />
                  <button 
                    onClick={() => setIsEditModalOpen(true)}
                    className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-50 shadow-sm transition-all active:scale-95"
                  >
                    Edit Profile
                  </button>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">{profileData.name}</h1>
                  <p className="text-slate-500">{profileData.type} • Member since 2021</p>
                </div>
              </div>
            </div>

            {/* Settings Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <User size={20} className="text-[#008236]" /> Company Details
                </h3>
                <div className="space-y-4">
                  <SettingRow icon={<Mail size={18} />} label="Email" value={profileData.email} />
                  <SettingRow icon={<Phone size={18} />} label="Phone" value={profileData.phone} />
                  <SettingRow icon={<MapPin size={18} />} label="Location" value={profileData.location} />
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Shield size={20} className="text-[#008236]" /> Security
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2">
                    <span className="text-sm font-medium text-slate-600">Password</span>
                    <button 
                      onClick={() => setIsPassModalOpen(true)}
                      className="text-sm text-[#008236] font-bold hover:underline transition-colors"
                    >
                      Change
                    </button>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-sm font-medium text-slate-600">Two-Factor Auth</span>
                    <span className="text-xs bg-[#008236]/10 text-[#008236] font-bold px-2 py-1 rounded">Enabled</span>
                  </div>
                </div>
              </div>
            </div>

             <div className="bg-red-50 p-6 rounded-xl border border-red-100 flex items-center justify-between">
                <div>
                  <h4 className="text-red-900 font-bold">Sign Out</h4>
                  <p className="text-red-700/80 text-sm">Securely log out of your account.</p>
                </div>
                <button 
                  onClick={handleLogOut}
                  className="flex items-center gap-2 bg-white text-red-600 px-4 py-2 rounded-lg text-sm font-bold border border-red-200 hover:bg-red-50 transition-colors"
                >
                  <LogOut size={16} /> Log Out
                </button>
             </div>
          </div>
        </div>
      </main>

      {/* --- EDIT PROFILE MODAL --- */}
      {isEditModalOpen && (
        <EditProfileModal 
          data={profileData} 
          onClose={() => setIsEditModalOpen(false)} 
          onSave={handleSaveProfile} 
        />
      )}

      {/* --- CHANGE PASSWORD MODAL --- */}
      {isPassModalOpen && (
        <ChangePasswordModal 
          onClose={() => setIsPassModalOpen(false)} 
          onSave={handleSavePassword}
        />
      )}
    </div>
  );
}

// --- MODAL COMPONENTS ---
function ChangePasswordModal({ onClose, onSave }) {
  const [passwords, setPasswords] = useState({ current: '', new: '', confirm: '' });

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="p-6 border-b flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Lock className="text-[#008236]" size={20} />
            <h3 className="text-xl font-bold text-slate-800">Update Password</h3>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded-full text-slate-400"><X size={20}/></button>
        </div>
        
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Current Password</label>
            <input 
              type="password" 
              className="w-full px-4 py-2 bg-slate-50 border rounded-lg text-sm font-semibold outline-none focus:ring-2 focus:ring-[#008236]"
              placeholder="••••••••"
              onChange={(e) => setPasswords({...passwords, current: e.target.value})}
            />
          </div>
          <div className="h-px bg-slate-100" />
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">New Password</label>
            <input 
              type="password" 
              className="w-full px-4 py-2 bg-slate-50 border rounded-lg text-sm font-semibold outline-none focus:ring-2 focus:ring-[#008236]"
              placeholder="Min. 8 characters"
              onChange={(e) => setPasswords({...passwords, new: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Confirm New Password</label>
            <input 
              type="password" 
              className="w-full px-4 py-2 bg-slate-50 border rounded-lg text-sm font-semibold outline-none focus:ring-2 focus:ring-[#008236]"
              placeholder="Repeat new password"
              onChange={(e) => setPasswords({...passwords, confirm: e.target.value})}
            />
          </div>
        </div>

        <div className="p-6 bg-slate-50 border-t flex gap-3">
          <button onClick={onClose} className="flex-1 py-2.5 font-bold text-slate-500 hover:text-slate-700">Cancel</button>
          <button 
            onClick={() => onSave(passwords)}
            disabled={!passwords.new || passwords.new !== passwords.confirm}
            className="flex-1 py-2.5 bg-[#008236] disabled:bg-slate-300 text-white rounded-xl font-bold shadow-lg shadow-green-200 hover:bg-[#00692b] transition-all"
          >
            Update Password
          </button>
        </div>
      </div>
    </div>
  );
}

function EditProfileModal({ data, onClose, onSave }) {
  const [formData, setFormData] = useState({...data});
  const fileInputRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setFormData({...formData, image: reader.result});
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="p-6 border-b flex justify-between items-center">
          <h3 className="text-xl font-bold text-slate-800">Edit Profile</h3>
          <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded-full text-slate-400"><X size={20}/></button>
        </div>
        
        <div className="p-6 space-y-4">
          <div className="flex flex-col items-center mb-4">
            <div className="relative group cursor-pointer" onClick={() => fileInputRef.current.click()}>
              <img src={formData.image} className="w-24 h-24 rounded-2xl object-cover border-4 border-slate-100 group-hover:opacity-75 transition-opacity" alt="Preview"/>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 text-white">
                <Camera size={24} />
              </div>
              <input type="file" ref={fileInputRef} className="hidden" onChange={handleImageUpload} accept="image/*" />
            </div>
            <p className="text-[10px] font-bold text-slate-400 mt-2 uppercase tracking-wider">Click to change photo</p>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Company Name</label>
            <input 
              type="text" 
              className="w-full px-4 py-2 bg-slate-50 border rounded-lg text-sm font-semibold outline-none focus:ring-2 focus:ring-[#008236]"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Email Address</label>
            <input 
              type="email" 
              className="w-full px-4 py-2 bg-slate-50 border rounded-lg text-sm font-semibold outline-none focus:ring-2 focus:ring-[#008236]"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Phone Number</label>
            <input 
              type="text" 
              className="w-full px-4 py-2 bg-slate-50 border rounded-lg text-sm font-semibold outline-none focus:ring-2 focus:ring-[#008236]"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Location</label>
            <input 
              type="text" 
              className="w-full px-4 py-2 bg-slate-50 border rounded-lg text-sm font-semibold outline-none focus:ring-2 focus:ring-[#008236]"
              value={formData.location}
              onChange={(e) => setFormData({...formData, location: e.target.value})}
            />
          </div>
        </div>

        <div className="p-6 bg-slate-50 border-t flex gap-3">
          <button onClick={onClose} className="flex-1 py-2.5 font-bold text-slate-500 hover:text-slate-700">Cancel</button>
          <button 
            onClick={() => onSave(formData)}
            className="flex-1 py-2.5 bg-[#008236] text-white rounded-xl font-bold shadow-lg shadow-green-200 hover:bg-[#00692b] transition-all"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

function SettingRow({ icon, label, value }) {
  return (
    <div className="flex items-center gap-4 py-2 border-b border-slate-50 last:border-0">
      <div className="text-slate-400">{icon}</div>
      <div className="flex-1">
        <p className="text-xs text-slate-500 font-medium">{label}</p>
        <p className="text-sm font-semibold text-slate-900">{value}</p>
      </div>
    </div>
  );
}