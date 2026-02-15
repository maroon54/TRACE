import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Recycle, BarChart3, Handshake, Shield } from 'lucide-react';
import { useAuth } from '../AuthContext';

export default function SignUp() {
  const navigate = useNavigate();
  const { signup } = useAuth();

  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    password: ''
  });
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.fullName || !formData.companyName || !formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }

    if (!agreedToTerms) {
      setError('Please agree to the Terms of Service and Privacy Policy');
      return;
    }

    try {
      setError('');
      setLoading(true);
      
      // Create user with Firebase
      const userCredential = await signup(formData.email, formData.password);
      
      // Optional: Store additional user data in Firestore
      // You can add this later if you want to store company name, full name, etc.
      console.log('User created:', userCredential.user);
      
      navigate('/marketplace');
    } catch (err) {
      console.error('Signup error:', err);
      
      // Handle specific Firebase errors
      switch (err.code) {
        case 'auth/email-already-in-use':
          setError('An account with this email already exists');
          break;
        case 'auth/invalid-email':
          setError('Invalid email address');
          break;
        case 'auth/operation-not-allowed':
          setError('Email/password accounts are not enabled');
          break;
        case 'auth/weak-password':
          setError('Password is too weak. Please use a stronger password');
          break;
        default:
          setError('Failed to create account. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 font-sans">
      <header className="flex justify-between items-center p-6 bg-white border-b border-gray-200">
        <div className="flex items-center space-x-2 text-green-700 font-bold text-xl">
          <Recycle className="w-7 h-7" />
          <span className="text-gray-900">ReCircle</span>
        </div>
        <nav className="hidden md:flex space-x-6 text-sm font-medium text-gray-600">
          <Link to="/platform" className="hover:text-black">Platform</Link>
          <Link to="/solutions" className="hover:text-black">Solutions</Link>
          <Link to="/resources" className="hover:text-black">Resources</Link>
        </nav>
        <div className="flex items-center space-x-4 text-sm">
          <span className="text-gray-500">Already have an account?</span>
          <Link to="/login" className="text-green-700 font-semibold hover:underline">Log In</Link>
        </div>
      </header>

      <main className="flex-grow flex items-center justify-center p-8">
        <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-8 pr-10">
            <h1 className="text-5xl font-extrabold text-gray-900 leading-tight">
              The future of B2B <br/>
              <span className="text-green-700">circular economy</span> <br/>
              starts here.
            </h1>
            <p className="text-lg text-gray-600">
              Join thousands of enterprises reducing waste, optimizing resource lifecycles, and scaling sustainable operations.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-green-100 p-2 rounded-lg text-green-700">
                  <BarChart3 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Real-time Tracking</h3>
                  <p className="text-sm text-gray-500">Monitor your material flows with industry-leading precision.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-green-100 p-2 rounded-lg text-green-700">
                  <Handshake className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Verified Network</h3>
                  <p className="text-sm text-gray-500">Connect with pre-vetted circular economy partners globally.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-green-100 p-2 rounded-lg text-green-700">
                  <Shield className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Enterprise Security</h3>
                  <p className="text-sm text-gray-500">Bank-grade encryption and ISO-compliant data handling.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Create your ReCircle account</h2>
            <p className="text-gray-500 text-sm mb-6">Join the leading B2B circular economy platform.</p>

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            <form className="space-y-5" onSubmit={handleSignUp}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input 
                    type="text" 
                    name="fullName"
                    placeholder="Jane Doe"
                    value={formData.fullName}
                    onChange={handleChange}
                    disabled={loading}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-600 focus:border-green-600 outline-none disabled:opacity-50" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                  <input 
                    type="text" 
                    name="companyName"
                    placeholder="Acme Corp"
                    value={formData.companyName}
                    onChange={handleChange}
                    disabled={loading}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-600 focus:border-green-600 outline-none disabled:opacity-50" 
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Work Email</label>
                <input 
                  type="email" 
                  name="email"
                  placeholder="jane@company.com"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={loading}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-600 focus:border-green-600 outline-none disabled:opacity-50" 
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <input 
                  type="password" 
                  name="password"
                  placeholder="At least 8 characters"
                  value={formData.password}
                  onChange={handleChange}
                  disabled={loading}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-600 focus:border-green-600 outline-none disabled:opacity-50" 
                />
              </div>

              <div className="flex items-center">
                <input 
                  type="checkbox" 
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  disabled={loading}
                  className="h-4 w-4 text-green-700 focus:ring-green-600 border-gray-300 rounded disabled:opacity-50" 
                />
                <label className="ml-2 block text-sm text-gray-500">
                  I agree to the <a href="#" className="text-green-700 hover:underline">Terms of Service</a> and <a href="#" className="text-green-700 hover:underline">Privacy Policy</a>.
                </label>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-green-700 text-white py-3 rounded-md font-semibold hover:bg-green-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Creating Account...' : 'Create Account'}
              </button>
            </form>
            
            <p className="mt-6 text-center text-sm text-gray-600">
              Already have an account? <Link to="/login" className="text-green-700 font-semibold hover:underline">Log In</Link>
            </p>
          </div>

        </div>
      </main>
    </div>
  );
}