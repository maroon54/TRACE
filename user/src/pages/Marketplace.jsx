import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Recycle, Search, Bell, MessageSquare, FolderOpen, Boxes, Factory, 
  Armchair, Package, MapPin, Leaf, Eye, X, CheckCircle2, Settings, HelpCircle, LogOut, ArrowRight, ChevronDown 
} from 'lucide-react';
import { useAuth } from '../AuthContext';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp, onSnapshot } from 'firebase/firestore';

// IMPORT YOUR LOGO HERE (Adjust the path if your assets folder is located elsewhere)
import logo from '../assets/logo.png';

export default function Marketplace() {
  const { currentUser, logout } = useAuth();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showBuyModal, setShowBuyModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();
  const [description, setDescription] = useState('');
  const [note, setNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // --- ADDED: Dynamic Listings State ---
  const [listings, setListings] = useState([]);

  // Extract user display name from email (before @)
  const getUserDisplayName = () => {
    if (!currentUser?.email) return 'User';
    const emailName = currentUser.email.split('@')[0];
    const nameParts = emailName.replace(/[._-]/g, ' ').split(' ');
    return nameParts
      .filter(part => part.length > 0)
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  };

  // Extract company name from email domain
  const getCompanyName = () => {
    if (!currentUser?.email) return 'Company';
    const domain = currentUser.email.split('@')[1];
    if (!domain) return 'Company';
    const companyName = domain.split('.')[0];
    return companyName.charAt(0).toUpperCase() + companyName.slice(1);
  };

  // Map condition codes to display info (color, label, background)
  const getConditionInfo = (condition) => {
    const conditionMap = {
      'green': {
        label: 'Good as New',
        bgColor: 'bg-green-50',
        textColor: 'text-green-700',
        badgeBg: 'bg-green-100'
      },
      'yellow': {
        label: 'Cleaning Required',
        bgColor: 'bg-yellow-50',
        textColor: 'text-yellow-700',
        badgeBg: 'bg-yellow-100'
      },
      'orange': {
        label: 'Required Repair',
        bgColor: 'bg-orange-50',
        textColor: 'text-orange-700',
        badgeBg: 'bg-orange-100'
      },
      'red': {
        label: 'Severely Damaged',
        bgColor: 'bg-red-50',
        textColor: 'text-red-700',
        badgeBg: 'bg-red-100'
      }
    };
    return conditionMap[condition] || conditionMap['green'];
  };

  // Handle logout
  const handleLogout = async () => {
    try {
      await logout();
      setIsProfileOpen(false);
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  // Handle order placement
  const handleConfirmPurchase = async () => {
    if (!selectedItem || !currentUser) return;
    
    setIsSubmitting(true);
    
    try {
      const timestamp = Date.now();
      const orderId = `ORD-${new Date().getFullYear()}-${String(timestamp).slice(-6)}`;
      
      const now = new Date();
      const orderDate = now.toLocaleString('en-US', {
        year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', hour12: true
      });
      
      const deliveryDate = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
      const formattedDeliveryDate = deliveryDate.toLocaleDateString('en-US', {
        year: 'numeric', month: '2-digit', day: '2-digit'
      });
      
      const orderData = {
        id: orderId,
        status: 'pending',
        buyer: {
          name: getUserDisplayName(),
          email: currentUser.email,
          phone: currentUser.phoneNumber || 'Not provided',
          location: 'Quezon City, Metro Manila' 
        },
        seller: {
          name: 'ReCircle Marketplace',
          email: 'seller@recircle.com'
        },
        item: {
          name: selectedItem.title,
          category: selectedItem.category,
          image: selectedItem.img
        },
        amount: selectedItem.price,
        quantity: `${quantity} units`,
        description: description || 'No specific requirements',
        note: note || '',
        date: orderDate,
        deliveryDate: formattedDeliveryDate,
        paymentMethod: paymentMethod,
        createdAt: serverTimestamp(),
        userId: currentUser.uid
      };
      
      await addDoc(collection(db, 'orders'), orderData);
      
      alert('Order placed successfully! Your order is now pending approval.');
      
      setShowBuyModal(false);
      setQuantity(1);
      setDescription('');
      setNote('');
      setPaymentMethod('Cash on Delivery');
      setSelectedItem(null);
      
    } catch (error) {
      console.error('Error placing order:', error);
      alert('Failed to place order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- ADDED: Fetching Products from Firebase ---
  useEffect(() => {
    // Mu-kuhag real-time updates gikan sa 'listings' collection
    const unsubscribe = onSnapshot(collection(db, 'listings'), (snapshot) => {
      const fetchedListings = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          title: data.title || 'Untitled Item',
          price: data.price ? `₱${data.price.replace('₱', '')}` : '₱0',
          img: data.image || 'https://via.placeholder.com/500?text=No+Image',
          location: data.location || 'Local Warehouse',
          category: data.category || 'Raw Materials',
          description: data.description || 'No description provided.',
          condition: data.condition || 'green',
          status: data.status || 'Active'
        };
      });

      // Filter to show only 'Active' listings
      const activeListings = fetchedListings.filter(item => item.status === 'Active');
      setListings(activeListings);
    });

    return () => unsubscribe();
  }, []);

  const filteredListings = selectedCategory === 'All' ? listings : listings.filter((l) => l.category === selectedCategory);

  const ITEMS_PER_PAGE = 6;
  const totalPages = Math.max(1, Math.ceil(filteredListings.length / ITEMS_PER_PAGE));
  const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIdx = Math.min(startIdx + ITEMS_PER_PAGE, filteredListings.length);
  const paginatedListings = filteredListings.slice(startIdx, endIdx);

  const getPageNumbers = (total, current) => {
    const pages = [];
    if (total <= 7) {
      for (let i = 1; i <= total; i++) pages.push(i);
    } else {
      pages.push(1);
      if (current > 3) pages.push('left-ellipsis');
      const start = Math.max(2, current - 1);
      const end = Math.min(total - 1, current + 1);
      for (let i = start; i <= end; i++) pages.push(i);
      if (current < total - 2) pages.push('right-ellipsis');
      pages.push(total);
    }
    return pages;
  };

  const pagesToShow = getPageNumbers(totalPages, currentPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory]);

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans text-gray-900">
      
      {/* Top Navbar */}
      <header className="flex items-center justify-between px-4 md:px-8 py-3 bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="flex items-center space-x-10">
          
          {/* LOGO REPLACED HERE */}
          <div className="flex items-center cursor-pointer">
            <img src={logo} alt="Company Logo" className="h-20 w-auto object-contain" />
          </div>

          <nav className="hidden lg:flex space-x-8 text-sm font-semibold text-gray-500">
            <Link to="/marketplace" className="text-green-700 border-b-2 border-green-700 pb-[18px] pt-4">Marketplace</Link>
            <Link to="/orders" className="hover:text-gray-900 pt-4 pb-[18px]">Orders</Link>
            <Link to="/reviews" className="hover:text-gray-900 pt-4 pb-[18px]">Reviews</Link>
            <Link to="/profile" className="hover:text-gray-900 pt-4 pb-[18px]">Profile</Link>
          </nav>
        </div>
        
        <div className="flex items-center space-x-4 md:space-x-6 flex-1 justify-end">
          <div className="relative w-full max-w-md hidden md:block">
            <input 
              type="text" 
              placeholder="Search 10-ton steel, HDPE pellets..." 
              className="w-full bg-gray-100 text-sm rounded-lg px-10 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-600 border border-transparent" 
            />
            <span className="absolute left-3 top-2.5 text-gray-400">
              <Search className="w-5 h-5" />
            </span>
          </div>
          <button className="text-gray-500 hover:text-gray-700">
            <Bell className="w-5 h-5 md:w-6 md:h-6" />
          </button>
          <button className="text-gray-500 hover:text-gray-700 hidden sm:block">
            <MessageSquare className="w-5 h-5 md:w-6 md:h-6" />
          </button>
          
          {/* Interactive Profile Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className={`w-9 h-9 rounded-full bg-green-100 border-2 transition-all flex items-center justify-center text-green-700 font-bold text-sm ${isProfileOpen ? 'border-green-600 shadow-md' : 'border-green-200 hover:border-green-400'}`}
            >
              {getUserDisplayName().charAt(0).toUpperCase()}
            </button>

            {/* Dropdown Menu */}
            {isProfileOpen && (
              <div className="absolute right-0 top-12 w-[340px] max-h-[calc(100vh-100px)] overflow-y-auto bg-white rounded-3xl shadow-2xl border border-gray-100 p-6 z-50 animate-fadeIn">
                
                {/* Header */}
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold text-lg">
                      {getUserDisplayName().charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 flex items-center">
                        {getUserDisplayName()}
                      </h3>
                      <p className="text-xs text-gray-500 flex items-center mt-0.5">
                        {getCompanyName()} <span className="mx-1">•</span> 
                        <span className="text-green-600 font-bold flex items-center">
                          VERIFIED <CheckCircle2 className="w-3 h-3 ml-1" />
                        </span>
                      </p>
                    </div>
                  </div>
                  <button onClick={() => setIsProfileOpen(false)} className="text-gray-400 hover:text-gray-600">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* User Email Display */}
                <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-500 font-medium mb-1">Email</p>
                  <p className="text-sm text-gray-700 font-medium truncate">{currentUser?.email}</p>
                </div>

                {/* Sustainability Impact Box */}
                <div className="bg-[#f4f7fa] rounded-2xl p-4 mb-4 relative overflow-hidden">
                  <p className="text-[10px] font-bold text-gray-500 tracking-wider uppercase mb-1">Sustainability Impact</p>
                  <div className="flex items-end space-x-2">
                    <span className="text-2xl font-bold text-gray-900">42.5t</span>
                    <span className="text-sm font-medium text-gray-600 mb-1">Carbon Saved</span>
                  </div>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                    <Leaf className="w-5 h-5 text-green-600" />
                  </div>
                </div>

                {/* Menu Links */}
                <nav className="space-y-1 mb-4">
                  <Link to="/orders" className="flex items-center justify-between px-2 py-3 text-sm font-semibold text-gray-700 hover:text-gray-900 rounded-lg hover:bg-gray-50 transition group">
                    <div className="flex items-center">
                      <Package className="w-4 h-4 mr-3 text-gray-400 group-hover:text-gray-600" />
                      My Orders
                    </div>
                    <ChevronDown className="w-4 h-4 text-gray-300 -rotate-90" />
                  </Link>
                  <Link to="/profile" className="flex items-center justify-between px-2 py-3 text-sm font-semibold text-gray-700 hover:text-gray-900 rounded-lg hover:bg-gray-50 transition group">
                    <div className="flex items-center">
                      <Settings className="w-4 h-4 mr-3 text-gray-400 group-hover:text-gray-600" />
                      Settings
                    </div>
                  </Link>
                  <button className="w-full flex items-center justify-between px-2 py-3 text-sm font-semibold text-gray-700 hover:text-gray-900 rounded-lg hover:bg-gray-50 transition group">
                    <div className="flex items-center">
                      <HelpCircle className="w-4 h-4 mr-3 text-gray-400 group-hover:text-gray-600" />
                      Support
                    </div>
                  </button>
                </nav>

                {/* Logout Button */}
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center bg-red-50 hover:bg-red-100 text-red-600 font-semibold py-3 rounded-xl transition mb-4"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Log Out
                </button>

                {/* Promo Box */}
                <div className="bg-[#143d24] rounded-2xl p-5">
                  <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center mb-3">
                    <Recycle className="w-4 h-4 text-green-400" />
                  </div>
                  <h4 className="text-white font-bold text-sm mb-1">Have surplus materials?</h4>
                  <p className="text-xs text-green-50/70 mb-4 leading-relaxed">
                    List your unused industrial stock and earn credit while reducing waste.
                  </p>
                  <button
                    onClick={() => navigate('/seller')}
                    className="w-full bg-green-600 hover:bg-green-700 text-white text-sm font-bold py-2.5 rounded-xl transition flex items-center justify-center"
                  >
                    Become a Seller <ArrowRight className="w-4 h-4 ml-2" />
                  </button>
                </div>

              </div>
            )}
          </div>
          {/* End Profile Dropdown */}

        </div>
      </header>

      {/* Main Content Area */}
      <div className="max-w-[1400px] mx-auto py-8 px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-8">
        
        {/* Left Sidebar (Filters) */}
        <aside className="w-full lg:w-[260px] flex-shrink-0 lg:block hidden">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-lg text-gray-900">Filters</h3>
            <button
              onClick={() => setSelectedCategory('All')}
              className="text-xs text-green-700 font-semibold hover:underline"
            >
              Reset All
            </button>
          </div>
          
          <div className="space-y-8">
            {/* Category */}
            <div>
              <h4 className="text-xs font-bold text-gray-400 mb-3 tracking-wider uppercase">Category</h4>
              <ul className="space-y-1 text-sm text-gray-600 font-medium">
                <li
                  onClick={() => setSelectedCategory('All')}
                  className={`${selectedCategory === 'All' ? 'bg-green-50 text-green-700' : 'hover:bg-gray-100'} px-3 py-2.5 rounded-lg flex items-center cursor-pointer transition`}
                  role="button"
                  tabIndex={0}
                >
                  <FolderOpen className="w-5 h-5 mr-3" /> All Materials
                </li>
                <li
                  onClick={() => setSelectedCategory('Raw Materials')}
                  className={`${selectedCategory === 'Raw Materials' ? 'bg-green-50 text-green-700' : 'hover:bg-gray-100'} px-3 py-2.5 rounded-lg flex items-center cursor-pointer transition`}
                  role="button"
                  tabIndex={0}
                >
                  <Boxes className="w-5 h-5 mr-3 text-gray-400" /> Raw Materials
                </li>
                <li
                  onClick={() => setSelectedCategory('Industrial Assets')}
                  className={`${selectedCategory === 'Industrial Assets' ? 'bg-green-50 text-green-700' : 'hover:bg-gray-100'} px-3 py-2.5 rounded-lg flex items-center cursor-pointer transition`}
                  role="button"
                  tabIndex={0}
                >
                  <Factory className="w-5 h-5 mr-3 text-gray-400" /> Industrial Assets
                </li>
                <li
                  onClick={() => setSelectedCategory('Office Surplus')}
                  className={`${selectedCategory === 'Office Surplus' ? 'bg-green-50 text-green-700' : 'hover:bg-gray-100'} px-3 py-2.5 rounded-lg flex items-center cursor-pointer transition`}
                  role="button"
                  tabIndex={0}
                >
                  <Armchair className="w-5 h-5 mr-3 text-gray-400" /> Office Surplus
                </li>
                <li
                  onClick={() => setSelectedCategory('Packaging')}
                  className={`${selectedCategory === 'Packaging' ? 'bg-green-50 text-green-700' : 'hover:bg-gray-100'} px-3 py-2.5 rounded-lg flex items-center cursor-pointer transition`}
                  role="button"
                  tabIndex={0}
                >
                  <Package className="w-5 h-5 mr-3 text-gray-400" /> Packaging
                </li>
              </ul>
            </div>

            {/* Price Range */}
            <div className="border-t border-gray-200 pt-6">
              <h4 className="text-xs font-bold text-gray-400 mb-4 tracking-wider uppercase">Price Range ($)</h4>
              <div className="px-2">
                <input type="range" className="w-full accent-green-700" min="500" max="50000" />
                <div className="flex justify-between text-xs text-gray-500 mt-2 font-medium">
                  <span>$500</span>
                  <span>$50,000+</span>
                </div>
              </div>
            </div>

            {/* Condition */}
            <div className="border-t border-gray-200 pt-6">
              <h4 className="text-xs font-bold text-gray-400 mb-3 tracking-wider uppercase">Condition</h4>
              <div className="space-y-3 text-sm font-medium">
                <label className="flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="w-4 h-4 text-green-700 rounded border-gray-300 focus:ring-green-600" />
                  <span className="ml-3 text-green-700 font-semibold">Good as New</span>
                </label>
                <label className="flex items-center cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 text-yellow-500 rounded border-gray-300 focus:ring-yellow-600" />
                  <span className="ml-3 text-yellow-600 font-semibold">Cleaning Required</span>
                </label>
                <label className="flex items-center cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 text-orange-500 rounded border-gray-300 focus:ring-orange-600" />
                  <span className="ml-3 text-orange-600 font-semibold">Required Repair</span>
                </label>
                <label className="flex items-center cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 text-red-600 rounded border-gray-300 focus:ring-red-600" />
                  <span className="ml-3 text-red-600 font-semibold">Severely Damaged</span>
                </label>
              </div>
            </div>

            {/* Call to Action Box */}
            <div className="bg-green-700 text-white p-6 rounded-2xl shadow-lg mt-8">
              <h3 className="font-bold text-lg mb-2">Sell Surplus?</h3>
              <p className="text-sm text-green-50 mb-5 leading-relaxed">Turn your industrial waste into profit and save carbon.</p>
              <button
                onClick={() => navigate('/seller')}
                className="w-full bg-white text-green-700 font-bold py-2.5 rounded-lg hover:bg-gray-50 transition shadow-sm"
              >
                List Your Material
              </button>
            </div>
          </div>
        </aside>

        {/* Right Area (Listings) */}
        <main className="flex-1 min-w-0">
          
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center mb-8 gap-4">
            <div className="flex-1 min-w-0">
              <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Marketplace</h1>
              <p className="text-sm text-gray-500 mt-1">
                {filteredListings.length > 0 ? (
                  <>
                    Showing {startIdx + 1}–{endIdx} of {filteredListings.length}{' '}
                    {selectedCategory !== 'All' ? (
                      <>in {selectedCategory}</>
                    ) : (
                      <>for industrial materials</>
                    )}
                  </>
                ) : (
                  <>
                    No listings {selectedCategory !== 'All' ? <>in {selectedCategory}</> : <>found</>}
                  </>
                )}
              </p>
            </div>
            <div className="w-full lg:w-auto flex items-center lg:justify-end gap-2">
              <span className="text-sm text-gray-500 font-medium">Sort by:</span>
              <select className="flex-1 lg:flex-none min-w-0 border border-gray-300 bg-white rounded-lg text-sm px-4 py-2 font-medium focus:outline-none focus:ring-2 focus:ring-green-600 cursor-pointer">
                <option>Relevance</option>
                <option>Price: Low to High</option>
                <option>Newest First</option>
              </select>
            </div>
          </div>

          {/* Grid of Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {paginatedListings.map((item) => {
              const conditionInfo = getConditionInfo(item.condition);
              return (
                <div key={item.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col h-full">
                  
                  {/* Card Image */}
                  <div className="relative h-52 bg-gray-200 flex-shrink-0">
                    <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                    <div className="absolute top-3 left-3 bg-green-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
                      Score: A+
                    </div>
                  </div>
                  
                  {/* Card Body */}
                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="font-bold text-gray-900 text-lg leading-snug mb-2 line-clamp-2">{item.title}</h3>
                    <p className="text-sm text-gray-500 mb-4 flex items-center">
                      <MapPin className="w-4 h-4 mr-1.5 text-gray-400" /> {item.location}
                    </p>
                    
                    {/* Condition Tag with Dynamic Colors */}
                    <div className={`${conditionInfo.bgColor} ${conditionInfo.textColor} text-xs font-bold px-3 py-1.5 rounded-lg inline-flex items-center mb-6 self-start`}>
                      <Leaf className="w-4 h-4 mr-1.5" /> {conditionInfo.label}
                    </div>

                    {/* Card Footer (Sticks to bottom) */}
                    <div className="flex justify-between items-end mt-auto pt-5 border-t border-gray-100">
                      <div>
                        <p className="text-[11px] text-gray-400 font-bold uppercase tracking-wider mb-0.5">Current Price</p>
                        <p className="font-bold text-xl text-green-700">{item.price}</p>
                      </div>
                      <div className="flex space-x-2">
                        <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-500 transition">
                          <Eye className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => {
                            setSelectedItem(item);
                            setShowBuyModal(true);
                          }}
                          className="bg-green-700 text-white px-5 py-2 rounded-lg font-bold text-sm hover:bg-green-800 transition shadow-sm"
                        >
                          Buy Now
                        </button>
                      </div>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
          
          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center mt-12 items-center gap-2">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className={`w-10 h-10 flex items-center justify-center rounded-lg border transition font-medium ${currentPage === 1 ? 'border-gray-200 text-gray-300 cursor-not-allowed' : 'border-gray-300 text-gray-600 hover:bg-gray-50'}`}
                aria-label="Previous page"
              >
                &lt;
              </button>
              {pagesToShow.map((p, idx) => (
                typeof p === 'number' ? (
                  <button
                    key={p}
                    onClick={() => setCurrentPage(p)}
                    className={`w-10 h-10 flex items-center justify-center rounded-lg font-bold transition shadow-sm ${currentPage === p ? 'bg-green-700 text-white' : 'border border-gray-300 text-gray-700 hover:bg-gray-50'}`}
                    aria-current={currentPage === p ? 'page' : undefined}
                  >
                    {p}
                  </button>
                ) : (
                  <span key={`${p}-${idx}`} className="w-10 h-10 flex items-center justify-center text-gray-400">…</span>
                )
              ))}
              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className={`w-10 h-10 flex items-center justify-center rounded-lg border transition font-medium ${currentPage === totalPages ? 'border-gray-200 text-gray-300 cursor-not-allowed' : 'border-gray-300 text-gray-600 hover:bg-gray-50'}`}
                aria-label="Next page"
              >
                &gt;
              </button>
            </div>
          )}

        </main>
      </div>

      {/* Updated Professional Buy Modal (RESTORED CUT-OFF CODE HERE) */}
      {showBuyModal && selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => !isSubmitting && setShowBuyModal(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            className="relative z-10 w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden"
          >
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-green-700 to-green-600 px-6 py-5">
              <div className="flex items-start justify-between">
                <div className="flex-1 pr-4">
                  <h3 className="text-xl font-bold text-white mb-1">Purchase Order</h3>
                  <p className="text-sm text-green-50 line-clamp-1">{selectedItem.title}</p>
                </div>
                <button
                  onClick={() => !isSubmitting && setShowBuyModal(false)}
                  disabled={isSubmitting}
                  className="text-white/80 hover:text-white transition-colors flex-shrink-0 disabled:opacity-50"
                  aria-label="Close"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-5">
              <p className="font-bold text-gray-700 border-b pb-4">Total Price: <span className="text-green-700 text-lg">{selectedItem.price}</span></p>
              
              <div>
                <label className="block text-sm font-bold text-gray-600 mb-2">Quantity Required</label>
                <input 
                  type="number" 
                  min="1" 
                  value={quantity} 
                  onChange={e => setQuantity(e.target.value)} 
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-600" 
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-gray-600 mb-2">Payment Method</label>
                <select 
                  value={paymentMethod} 
                  onChange={e => setPaymentMethod(e.target.value)} 
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-600 bg-white"
                >
                  <option>Cash on Delivery</option>
                  <option>Bank Transfer</option>
                  <option>Credit Card</option>
                </select>
              </div>

              <button 
                onClick={handleConfirmPurchase}
                disabled={isSubmitting}
                className="w-full mt-6 bg-green-700 hover:bg-green-800 text-white font-bold py-3.5 rounded-lg disabled:opacity-50 transition shadow-md"
              >
                {isSubmitting ? 'Processing Order...' : 'Confirm Order'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}