import React, { useState } from 'react';
import { Link } from 'react-router-dom';
// ADDED: Import your logo file
import logo from '../assets/logo.png'; 
import { Recycle, Star, Package, ThumbsUp, ThumbsDown, ChevronDown, ChevronUp, Filter, ShoppingBag, BarChart3 } from 'lucide-react';

export default function Reviews() {
  const [expandedProducts, setExpandedProducts] = useState({});
  const [selectedRating, setSelectedRating] = useState('All');
  const [viewMode, setViewMode] = useState('sold'); 

  const toggleExpand = (productId) => {
    setExpandedProducts(prev => ({
      ...prev,
      [productId]: !prev[productId]
    }));
  };

  const allData = {
    sold: [
      { 
        id: 1, 
        productName: '10-ton Industrial Cold-Rolled Steel Coils',
        img: 'https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?q=80&w=200&auto=format&fit=crop',
        averageRating: 4.5,
        reviews: [
          { id: 101, buyer: 'EcoBuild Corp', rating: 5, date: '2 days ago', text: 'Incredible quality on the recycled steel. Seamless transaction.', helpful: 12, notHelpful: 0 },
          { id: 102, buyer: 'Metro Structures Ltd', rating: 4, date: '3 weeks ago', text: 'Material was as expected. Delivery was delayed by a day.', helpful: 4, notHelpful: 1 }
        ]
      },
      { 
        id: 3, 
        productName: 'Bulk Recycled HDPE Pellets (Grey, 5 Tons)',
        img: 'https://images.unsplash.com/photo-1605557202138-08f1659dc13e?q=80&w=200&auto=format&fit=crop',
        averageRating: 5.0,
        reviews: [
          { id: 301, buyer: 'Industrial Dynamics', rating: 5, date: '2 weeks ago', text: 'The pellets melted down cleanly with zero impurities.', helpful: 24, notHelpful: 0 }
        ]
      }
    ],
    bought: [
      { 
        id: 1001, 
        productName: 'Pallet of 25 Refurbished Ergonomic Mesh Chairs',
        img: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?q=80&w=200&auto=format&fit=crop',
        averageRating: 4.0,
        reviews: [
          { id: 201, buyer: 'You (Alex Morgan)', rating: 4, date: '1 week ago', text: 'The refurbished chairs were exactly as described. One minor scratch.', helpful: 8, notHelpful: 2 }
        ]
      }
    ]
  };

  const filteredProducts = allData[viewMode].map(product => {
    if (selectedRating === 'All') return product;
    return {
      ...product,
      reviews: product.reviews.filter(review => review.rating === selectedRating)
    };
  }).filter(product => product.reviews.length > 0);

  const filterOptions = ['All', 5, 4, 3, 2, 1];

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans text-gray-900">
      <header className="flex items-center justify-between px-8 py-3 bg-white border-b border-gray-200 sticky top-0 z-20">
        <div className="flex items-center space-x-10">
          {/* UPDATED: Replaced Recycle icon with logo.png */}
<div className="flex items-center space-x-2 text-green-700 font-bold text-xl cursor-pointer">
  <img src={logo} alt="ReCircle Logo" className="w-20 h-20 object-contain" />
  <span className="hidden sm:block text-gray-900"></span>
</div>
          <nav className="hidden lg:flex space-x-8 text-sm font-semibold text-gray-500">
            <Link to="/marketplace" className="hover:text-gray-900 pt-4 pb-[18px]">Marketplace</Link>
            <Link to="/orders" className="hover:text-gray-900 pt-4 pb-[18px]">Orders</Link>
            <Link to="/reviews" className="text-green-700 border-b-2 border-green-700 pb-[18px] pt-4">Reviews</Link>
            <Link to="/profile" className="hover:text-gray-900 pt-4 pb-[18px]">Profile</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-[1000px] mx-auto py-10 px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Reviews</h1>
            <p className="text-sm text-gray-500 mt-1">
              Manage feedback for your circular economy transactions
            </p>
          </div>

          <div className="bg-gray-100 p-1 rounded-xl flex items-center border border-gray-200">
            <button 
              onClick={() => {setViewMode('sold'); setSelectedRating('All');}}
              className={`flex items-center px-4 py-2 rounded-lg text-sm font-bold transition ${viewMode === 'sold' ? 'bg-white text-green-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <BarChart3 className="w-4 h-4 mr-2" /> Items Sold
            </button>
            <button 
              onClick={() => {setViewMode('bought'); setSelectedRating('All');}}
              className={`flex items-center px-4 py-2 rounded-lg text-sm font-bold transition ${viewMode === 'bought' ? 'bg-white text-green-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <ShoppingBag className="w-4 h-4 mr-2" /> Items Bought
            </button>
          </div>
        </div>

        <div className="flex items-center space-x-3 mb-8 overflow-x-auto pb-2 scrollbar-hide border-b border-gray-100">
          <div className="flex items-center text-sm font-bold text-gray-400 mr-2">
            <Filter className="w-4 h-4 mr-2" />
            Rating:
          </div>
          {filterOptions.map(option => (
            <button
              key={option}
              onClick={() => setSelectedRating(option)}
              className={`flex items-center px-4 py-2 rounded-full text-sm font-bold transition-all ${
                selectedRating === option 
                  ? 'bg-green-700 text-white' 
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {option === 'All' ? 'All' : option} 
              {option !== 'All' && <Star fill="currentColor" className="w-3.5 h-3.5 ml-1.5 text-yellow-400" />}
            </button>
          ))}
        </div>

        <div className="space-y-6">
          {filteredProducts.length === 0 ? (
            <div className="bg-white border border-dashed border-gray-300 rounded-2xl p-16 text-center">
              <Package className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 font-medium text-lg">No reviews found in this category.</p>
              <button onClick={() => setSelectedRating('All')} className="text-green-700 text-sm font-bold mt-2 hover:underline">Clear all filters</button>
            </div>
          ) : (
            filteredProducts.map((product) => {
              const isExpanded = expandedProducts[product.id];
              return (
                <div key={product.id} className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden transition-all">
                  <div className="flex flex-col sm:flex-row">
                    <div className="w-full sm:w-48 h-40 sm:h-auto flex-shrink-0 bg-gray-100 border-b sm:border-b-0 sm:border-r border-gray-200">
                      <img src={product.img} alt={product.productName} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-center">
                      <div className="flex items-center text-xs font-bold text-green-600 uppercase tracking-widest mb-2">
                        {viewMode === 'sold' ? 'Review Received' : 'Review Submitted'}
                      </div>
                      <h3 className="font-bold text-gray-900 text-lg leading-snug flex items-start mb-2">
                        <Package className="w-5 h-5 mr-2 text-green-700 flex-shrink-0 mt-0.5" />
                        {product.productName}
                      </h3>
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="flex items-center space-x-1">
                          <span className="font-bold text-gray-900">{product.averageRating}</span>
                          <Star fill="currentColor" className="w-4 h-4 text-yellow-400" />
                        </div>
                        <span className="text-gray-300">•</span>
                        <span className="text-sm font-medium text-gray-500">
                          {product.reviews.length} {product.reviews.length === 1 ? 'Comment' : 'Comments'}
                        </span>
                      </div>
                      <button 
                        onClick={() => toggleExpand(product.id)}
                        className="inline-flex items-center justify-between w-full sm:w-auto px-4 py-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg text-sm font-semibold text-gray-700 transition"
                      >
                        {isExpanded ? 'Hide Details' : 'Show Details'}
                        {isExpanded ? <ChevronUp className="w-4 h-4 ml-2" /> : <ChevronDown className="w-4 h-4 ml-2" />}
                      </button>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="bg-gray-50 border-t border-gray-200 p-6 space-y-4">
                      {product.reviews.map((review) => (
                        <div key={review.id} className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <span className="text-sm font-bold text-gray-900 block mb-1">
                                {viewMode === 'sold' ? `Buyer: ${review.buyer}` : `Store: ${product.productName.split(' ')[0]} Supply`}
                              </span>
                              <div className="flex text-yellow-400">
                                {[...Array(5)].map((_, i) => (
                                  <Star key={i} fill={i < review.rating ? "currentColor" : "none"} className={`w-3.5 h-3.5 ${i >= review.rating && 'text-gray-300'}`} />
                                ))}
                              </div>
                            </div>
                            <span className="text-xs font-medium text-gray-400">{review.date}</span>
                          </div>
                          <p className="text-gray-600 text-sm leading-relaxed mb-4 italic">"{review.text}"</p>
                          <div className="flex items-center space-x-4 pt-3 border-t border-gray-100">
                            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Helpful feedback?</span>
                            <button className="flex items-center space-x-1.5 text-gray-500 hover:text-green-700 transition">
                              <ThumbsUp className="w-4 h-4" />
                              <span className="text-xs font-bold">{review.helpful}</span>
                            </button>
                            <button className="flex items-center space-x-1.5 text-gray-500 hover:text-red-600 transition">
                              <ThumbsDown className="w-4 h-4" />
                              <span className="text-xs font-bold">{review.notHelpful}</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </main>
    </div>
  );
}