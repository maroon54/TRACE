import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Recycle, ArrowLeft, Upload, Package, MapPin } from 'lucide-react';
// IMPORT FIREBASE FUNCTIONS DARI
import { db } from '../firebase'; 
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useAuth } from '../AuthContext'; // Import useAuth para ma-link sa user

const Seller = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth(); // Kuhaa ang current user
  
  // Add loading state
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [form, setForm] = useState({
    company: '',
    email: '',
    title: '',
    category: 'Raw Materials',
    quantity: '',
    location: '',
    description: '',
    photos: [],
  });

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleFiles = (files) => {
    if (!files) return;
    handleChange('photos', Array.from(files).slice(0, 8));
  };

  // UPDATED: Async submit para mo-save sa Firebase Firestore
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // E-save ang data sa Firestore collections (seller_listings)
      await addDoc(collection(db, 'seller_listings'), {
        userId: currentUser ? currentUser.uid : 'anonymous', // Ma-link sa account
        company: form.company,
        email: form.email,
        title: form.title,
        category: form.category,
        quantity: form.quantity,
        location: form.location,
        description: form.description,
        createdAt: serverTimestamp(),
      });

      // Redirect to Seller1 page pagkahuman og save
      navigate('/seller1'); 
    } catch (error) {
      console.error("Error adding document: ", error);
      alert("Naay problema sa pag-save. Palihug suwayi usab.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans text-gray-900">
      {/* Top Navbar */}
      <header className="flex items-center justify-between px-4 md:px-8 py-3 bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="flex items-center space-x-10">
          <Link to="/marketplace" className="flex items-center space-x-2 text-green-700 font-bold text-xl">
            <Recycle className="w-8 h-8" />
            <span className="text-gray-900 hidden sm:block">ReCircle</span>
          </Link>
        </div>
        <nav className="flex items-center gap-4 text-sm font-semibold text-gray-500">
          <Link to="/marketplace" className="hover:text-gray-900">Marketplace</Link>
          <Link to="/profile" className="hover:text-gray-900">Profile</Link>
        </nav>
      </header>

      {/* Content */}
      <main className="max-w-[1000px] mx-auto py-10 px-4 sm:px-6 lg:px-8">
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Seller Portal</h1>
            <p className="text-sm text-gray-500 mt-1">List your surplus materials and start receiving bids or direct purchases.</p>
          </div>
          <Link to="/marketplace" className="inline-flex items-center text-sm font-semibold text-gray-500 hover:text-gray-900">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Marketplace
          </Link>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Company Name</label>
                <input
                  type="text"
                  placeholder="e.g., TechSteel Inc."
                  value={form.company}
                  onChange={(e) => handleChange('company', e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none shadow-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Contact Email</label>
                <input
                  type="email"
                  placeholder="you@company.com"
                  value={form.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none shadow-sm"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Material Title</label>
                <input
                  type="text"
                  placeholder="e.g., Recycled HDPE Pellets (Grey, 5 Tons)"
                  value={form.title}
                  onChange={(e) => handleChange('title', e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none shadow-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => handleChange('category', e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none shadow-sm"
                >
                  <option>Raw Materials</option>
                  <option>Industrial Assets</option>
                  <option>Office Surplus</option>
                  <option>Packaging</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
              <textarea
                rows={4}
                placeholder="Describe the material, condition, and any certifications..."
                value={form.description}
                onChange={(e) => handleChange('description', e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none shadow-sm"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center"><Package className="w-4 h-4 mr-2 text-gray-400" /> Quantity</label>
                <input
                  type="number"
                  min={1}
                  placeholder="e.g., 5"
                  value={form.quantity}
                  onChange={(e) => handleChange('quantity', e.target.value === '' ? '' : Number(e.target.value))}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none shadow-sm"
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center"><MapPin className="w-4 h-4 mr-2 text-gray-400" /> Location</label>
                <input
                  type="text"
                  placeholder="City, Country"
                  value={form.location}
                  onChange={(e) => handleChange('location', e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none shadow-sm"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center"><Upload className="w-4 h-4 mr-2 text-gray-400" /> Photos</label>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => handleFiles(e.target.files)}
                className="block w-full text-sm text-gray-600"
              />
              <p className="text-xs text-gray-500 mt-1">Upload up to 8 images.</p>
            </div>

            <div className="pt-6 flex justify-end gap-3 border-top border-gray-100">
              <Link to="/marketplace" className="px-5 py-2.5 text-sm font-bold text-gray-600 hover:text-gray-900 transition">Cancel</Link>
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="px-5 py-2.5 text-sm font-bold text-white bg-green-700 rounded-lg hover:bg-green-800 transition shadow-sm disabled:opacity-50"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Listing'}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default Seller;