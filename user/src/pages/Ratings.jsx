import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar'; 
import { 
  Search, 
  Bell, 
  Star,
  MessageSquare,
  Filter
} from 'lucide-react';

export default function Ratings() {
  const navigate = useNavigate();
  const [selectedRating, setSelectedRating] = useState('All');

  // Mock data for the reviews
  const allReviews = [
    { id: 1, user: "Global Fabrications", rating: 5, comment: "Excellent material quality, exactly as described.", date: "2 days ago" },
    { id: 2, user: "Nexus Polymers", rating: 4, comment: "Quick delivery, though packaging could be better.", date: "1 week ago" },
    { id: 3, user: "Bio-Tech Indus", rating: 5, comment: "Highly recommended seller for industrial scraps!", date: "2 weeks ago" },
    { id: 4, user: "Urban Renewals", rating: 3, comment: "Decent quality, but shipping was delayed by 3 days.", date: "3 weeks ago" },
    { id: 5, user: "Eco Builders", rating: 2, comment: "The batch had more contamination than stated.", date: "1 month ago" },
  ];

  // Filter logic
  const filteredReviews = selectedRating === 'All' 
    ? allReviews 
    : allReviews.filter(rev => rev.rating === parseInt(selectedRating));

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      
      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        
        {/* Header */}
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Search reviews..." 
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#008236]"
            />
          </div>

          <div className="flex items-center gap-6">
            <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-colors">
              <Bell size={20} />
            </button>
            <div className="h-6 w-px bg-slate-200"></div>
            <button 
              onClick={() => navigate('/seller-profile')}
              className="flex items-center gap-3 pl-2 hover:bg-slate-50 p-2 rounded-lg transition-colors cursor-pointer"
            >
              <div className="hidden sm:block text-right">
                <p className="text-sm font-bold text-slate-900">Eco Corp Ltd.</p>
                <p className="text-xs text-[#008236] font-semibold bg-[#008236]/10 px-2 py-0.5 rounded-full inline-block">Verified Seller</p>
              </div>
              <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=100&h=100&q=80" alt="Profile" className="w-10 h-10 rounded-full border-2 border-slate-200 object-cover" />
            </button>
          </div>
        </header>

        {/* Ratings Content */}
        <div className="flex-1 overflow-y-auto p-8 bg-slate-50">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8">
            
            {/* LEFT FILTER PANEL */}
            <div className="w-full md:w-64 space-y-6">
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center gap-2 mb-4 text-slate-900 font-bold">
                  <Filter size={18} className="text-[#008236]" />
                  <h3>Filter by Rating</h3>
                </div>
                
                <div className="space-y-2">
                  {['All', '5', '4', '3', '2', '1'].map((star) => (
                    <button
                      key={star}
                      onClick={() => setSelectedRating(star)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all ${
                        selectedRating === star 
                        ? 'bg-[#008236] text-white font-bold' 
                        : 'bg-transparent text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {star === 'All' ? 'All Reviews' : (
                          <>
                            <span>{star} Stars</span>
                            <Star size={14} fill={selectedRating === star ? 'white' : '#fb923c'} stroke="none" />
                          </>
                        )}
                      </div>
                      <span className={`text-xs ${selectedRating === star ? 'text-green-100' : 'text-slate-400'}`}>
                        ({star === 'All' ? allReviews.length : allReviews.filter(r => r.rating === parseInt(star)).length})
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Stats Card */}
              <div className="bg-[#008236] p-6 rounded-xl text-white shadow-lg shadow-green-200">
                <p className="text-green-100 text-xs font-bold uppercase tracking-wider mb-1">Average Rating</p>
                <div className="flex items-end gap-2">
                  <h3 className="text-4xl font-black">4.9</h3>
                  <p className="text-green-100 text-sm mb-1 pb-1">/ 5.0</p>
                </div>
                <div className="flex text-orange-300 mt-2">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" stroke="none" />)}
                </div>
              </div>
            </div>

            {/* RIGHT: REVIEWS LIST */}
            <div className="flex-1 space-y-4">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-xl font-bold text-slate-900">
                  {selectedRating === 'All' ? 'All Reviews' : `${selectedRating} Star Reviews`}
                </h2>
                <span className="text-sm text-slate-500 font-medium">{filteredReviews.length} results found</span>
              </div>

              {filteredReviews.length > 0 ? (
                filteredReviews.map((rev) => (
                  <div key={rev.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:border-green-200 transition-all group">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-slate-100 group-hover:bg-[#008236]/10 rounded-full flex items-center justify-center text-slate-600 group-hover:text-[#008236] font-bold transition-colors">
                          {rev.user.charAt(0)}
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900">{rev.user}</h4>
                          <p className="text-xs text-slate-400 font-medium">{rev.date}</p>
                        </div>
                      </div>
                      <div className="flex text-orange-400">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            size={16} 
                            fill={i < rev.rating ? "currentColor" : "none"} 
                            className={i < rev.rating ? "" : "text-slate-200"}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-slate-600 text-sm leading-relaxed">"{rev.comment}"</p>
                    <div className="mt-4 flex items-center gap-4">
                      <button className="text-xs font-bold text-[#008236] flex items-center gap-1.5 hover:underline">
                        <MessageSquare size={14} /> Reply
                      </button>
                      <button className="text-xs font-bold text-slate-400 hover:text-slate-600">
                        Report
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="bg-white py-20 rounded-xl border border-dashed border-slate-300 text-center">
                  <p className="text-slate-400 font-medium">No {selectedRating} star reviews yet.</p>
                </div>
              )}
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}