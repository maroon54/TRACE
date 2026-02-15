import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Eye, EyeOff, Lock, Mail, AlertCircle, ArrowRight, Sparkles } from 'lucide-react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase'; 
import logo from '../assets/logo.png'; 

export default function AdminLogin() {
  const navigate = useNavigate();
  
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }
    
    setError('');
    setLoading(true);
    
    try {
      // Connect to Firebase!
      await signInWithEmailAndPassword(auth, email, password);
      
      // Navigate to the secure dashboard layout on success
      navigate('/dashboard'); 
      
    } catch (err) {
      console.error("Login Error:", err.code);
      if (err.code === 'auth/invalid-credential' || err.code === 'auth/user-not-found') {
        setError('Invalid email or password.');
      } else {
        setError('Failed to login. Please check your connection.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8fcf9] via-white to-[#f0f9f4] relative overflow-hidden flex items-center justify-center font-['Inter'] p-4">
      
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-[#6AA870]/20 via-[#0B823B]/10 to-transparent rounded-full blur-3xl animate-pulse" 
             style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-gradient-to-tl from-[#0B823B]/15 via-[#6AA870]/10 to-transparent rounded-full blur-3xl animate-pulse" 
             style={{ animationDuration: '10s', animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#6AA870]/5 rounded-full blur-3xl animate-pulse" 
             style={{ animationDuration: '12s', animationDelay: '4s' }} />
        
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(rgba(11, 130, 59, 0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(11, 130, 59, 0.03) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
            animation: 'gridMove 25s linear infinite'
          }}
        />
        
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-[20%] left-[15%] w-2 h-2 bg-[#0B823B]/20 rounded-full animate-float" 
               style={{ animationDelay: '0s', animationDuration: '6s' }} />
          <div className="absolute top-[60%] left-[80%] w-3 h-3 bg-[#6AA870]/20 rounded-full animate-float" 
               style={{ animationDelay: '2s', animationDuration: '8s' }} />
          <div className="absolute top-[40%] left-[60%] w-2 h-2 bg-[#0B823B]/15 rounded-full animate-float" 
               style={{ animationDelay: '4s', animationDuration: '7s' }} />
          <div className="absolute top-[80%] left-[30%] w-2 h-2 bg-[#6AA870]/15 rounded-full animate-float" 
               style={{ animationDelay: '1s', animationDuration: '9s' }} />
        </div>
      </div>

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-md">
        
        {/* Top Logo & Branding Section */}
        <div className="text-center mb-8 animate-fadeInDown">
          <div className="relative inline-block mb-6">
            <div className="absolute inset-0 bg-gradient-to-br from-[#0B823B]/40 via-[#6AA870]/30 to-[#0B823B]/20 blur-3xl rounded-full scale-150 animate-pulse" 
                 style={{ animationDuration: '4s' }} />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#6AA870]/30 via-transparent to-[#0B823B]/30 blur-2xl rounded-full scale-125 animate-spin-slow" />
            
            <div className="relative flex items-center justify-center w-28 h-28 group">
              <div className="absolute inset-0 rounded-full border-2 border-[#0B823B]/20 group-hover:border-[#0B823B]/40 transition-all duration-500 group-hover:scale-110" />
              <div className="absolute inset-2 rounded-full border border-[#6AA870]/10 group-hover:border-[#6AA870]/30 transition-all duration-500 group-hover:scale-105" />
              
              <img 
                src={logo} 
                alt="T.R.A.C.E Logo" 
                className="relative w-20 h-20 object-contain transition-all duration-700 group-hover:scale-110 group-hover:drop-shadow-2xl drop-shadow-xl z-10"
                style={{ filter: 'drop-shadow(0 0 20px rgba(11, 130, 59, 0.3))' }}
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div className="hidden w-20 h-20 items-center justify-center z-10">
                <Sparkles className="w-14 h-14 text-[#0B823B] drop-shadow-lg" strokeWidth={1.5} />
              </div>
            </div>
            
            <div className="absolute -top-3 -left-3 w-6 h-6 border-l-3 border-t-3 border-[#0B823B]/60 rounded-tl-xl transition-all duration-500 group-hover:border-[#0B823B] group-hover:-top-4 group-hover:-left-4" />
            <div className="absolute -top-3 -right-3 w-6 h-6 border-r-3 border-t-3 border-[#0B823B]/60 rounded-tr-xl transition-all duration-500 group-hover:border-[#0B823B] group-hover:-top-4 group-hover:-right-4" />
            <div className="absolute -bottom-3 -left-3 w-6 h-6 border-l-3 border-b-3 border-[#0B823B]/60 rounded-bl-xl transition-all duration-500 group-hover:border-[#0B823B] group-hover:-bottom-4 group-hover:-left-4" />
            <div className="absolute -bottom-3 -right-3 w-6 h-6 border-r-3 border-b-3 border-[#0B823B]/60 rounded-br-xl transition-all duration-500 group-hover:border-[#0B823B] group-hover:-bottom-4 group-hover:-right-4" />
          </div>

          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-3 tracking-tight">
            <span className="bg-gradient-to-r from-gray-900 via-[#0B823B] to-[#6AA870] bg-clip-text text-transparent">
              T.R.A.C.E
            </span>
            <span className="block text-2xl md:text-3xl mt-1 text-[#0B823B] font-bold">
              Admin Portal
            </span>
          </h1>
          
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent via-[#6AA870] to-[#6AA870]" />
            <p className="text-xs font-bold text-[#6AA870] uppercase tracking-[0.2em] flex items-center gap-2">
              <Shield className="w-3 h-3" />
              Secure Access
            </p>
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent via-[#6AA870] to-[#6AA870]" />
          </div>
        </div>

        {/* Login Card */}
        <div className="relative animate-fadeInUp" style={{ animationDelay: '0.15s' }}>
          
          <div className="absolute inset-0 bg-gradient-to-br from-[#0B823B]/10 via-transparent to-[#6AA870]/10 rounded-[2rem] blur-xl" />
          
          <div className="relative bg-white/80 backdrop-blur-xl border border-white/20 rounded-[2rem] p-8 shadow-2xl shadow-[#0B823B]/10">
            
            <div className="flex items-center justify-between mb-8 pb-5 border-b border-gray-100/50">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <div className="w-2.5 h-2.5 bg-[#0B823B] rounded-full animate-ping absolute" />
                  <div className="w-2.5 h-2.5 bg-[#0B823B] rounded-full" />
                </div>
                <span className="text-xs font-bold text-[#0B823B] tracking-wider">SYSTEM ONLINE</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 bg-gray-300/50 rounded-full" />
                <div className="w-1.5 h-1.5 bg-gray-400/50 rounded-full" />
                <div className="w-1.5 h-1.5 bg-[#0B823B] rounded-full shadow-lg shadow-[#0B823B]/50" />
              </div>
            </div>

            <div className="mb-8">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 bg-gradient-to-br from-[#0B823B]/10 to-[#6AA870]/10 rounded-xl">
                  <Lock className="w-5 h-5 text-[#0B823B]" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">
                  Authentication
                </h2>
              </div>
              <p className="text-sm text-gray-500 ml-14">Enter your admin credentials to access the dashboard</p>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-gradient-to-br from-red-50 to-red-50/50 border border-red-200/50 rounded-2xl animate-shake backdrop-blur-sm">
                <div className="flex items-start gap-3">
                  <div className="p-1.5 bg-red-100 rounded-lg">
                    <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-red-900 mb-0.5">Authentication Failed</p>
                    <p className="text-xs text-red-700/80">{error}</p>
                  </div>
                </div>
              </div>
            )}

            <form className="space-y-6" onSubmit={handleLogin}>
              
              <div className="group">
                <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#0B823B]" />
                  Admin Email Address
                </label>
                <div className="relative">
                  <input 
                    type="email" 
                    placeholder="admin@recircle.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={loading}
                    className="w-full px-5 py-4 bg-gray-50/50 border-2 border-gray-200/50 rounded-2xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#0B823B] focus:bg-white focus:ring-4 focus:ring-[#0B823B]/10 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 text-sm font-medium hover:border-gray-300"
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 w-2 h-2 bg-gray-300 rounded-full group-focus-within:bg-[#0B823B] transition-colors duration-300" />
                </div>
              </div>

              <div className="group">
                <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                  <Lock className="w-4 h-4 text-[#0B823B]" />
                  Password
                </label>
                <div className="relative">
                  <input 
                    type={showPassword ? 'text' : 'password'} 
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={loading}
                    className="w-full px-5 py-4 pr-14 bg-gray-50/50 border-2 border-gray-200/50 rounded-2xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#0B823B] focus:bg-white focus:ring-4 focus:ring-[#0B823B]/10 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 text-sm font-medium hover:border-gray-300"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    disabled={loading}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#0B823B] p-2 rounded-xl hover:bg-[#0B823B]/5 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="relative w-full mt-8 group overflow-hidden rounded-2xl disabled:cursor-not-allowed"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#0B823B] via-[#0d9444] to-[#0B823B] bg-[length:200%_100%] animate-gradient" />
                <div className="relative bg-gradient-to-br from-[#0B823B] to-[#096a30] hover:from-[#096a30] hover:to-[#0B823B] px-6 py-4 font-bold text-white shadow-xl shadow-[#0B823B]/30 transition-all duration-500 flex items-center justify-center gap-3 group-hover:shadow-2xl group-hover:shadow-[#0B823B]/40 group-hover:scale-[1.02] active:scale-[0.98]">
                  {loading ? (
                    <>
                      <div className="relative">
                        <div className="w-5 h-5 border-3 border-white/30 rounded-full" />
                        <div className="absolute inset-0 w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin" />
                      </div>
                      <span className="tracking-wide">AUTHENTICATING</span>
                      <div className="flex gap-1">
                        <div className="w-1 h-1 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                        <div className="w-1 h-1 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                        <div className="w-1 h-1 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                      </div>
                    </>
                  ) : (
                    <>
                      <Shield className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                      <span className="tracking-wide">ACCESS ADMIN PANEL</span>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                    </>
                  )}
                </div>
              </button>

            </form>

            <div className="mt-8 pt-6 border-t border-gray-100/50">
              <div className="flex items-center justify-center gap-6 text-xs">
                <div className="flex items-center gap-2 text-gray-500">
                  <div className="w-1.5 h-1.5 bg-[#0B823B] rounded-full" />
                  <span className="font-semibold">FIREBASE CONNECTED</span>
                </div>
                <div className="w-px h-4 bg-gray-200" />
                <div className="flex items-center gap-2 text-gray-500">
                  <span className="font-semibold">SECURE LOGIN</span>
                  <div className="w-1.5 h-1.5 bg-[#0B823B] rounded-full" />
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>

      <style>{`
        @keyframes fadeInDown { from { opacity: 0; transform: translateY(-30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes shake { 0%, 100% { transform: translateX(0); } 10%, 30%, 50%, 70%, 90% { transform: translateX(-3px); } 20%, 40%, 60%, 80% { transform: translateX(3px); } }
        @keyframes gridMove { 0% { transform: translateY(0); } 100% { transform: translateY(60px); } }
        @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-20px); } }
        @keyframes gradient { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
        @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-fadeInDown { animation: fadeInDown 0.8s cubic-bezier(0.16, 1, 0.3, 1); }
        .animate-fadeInUp { animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1); animation-fill-mode: both; }
        .animate-shake { animation: shake 0.5s cubic-bezier(0.36, 0.07, 0.19, 0.97); }
        .animate-float { animation: float ease-in-out infinite; }
        .animate-gradient { animation: gradient 3s ease infinite; }
        .animate-spin-slow { animation: spin-slow 20s linear infinite; }
      `}</style>
    </div>
  );
}