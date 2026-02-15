import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Recycle, Package, CheckCircle2, Clock, Truck, 
  ChevronRight, Search, Leaf, MapPin, ChevronDown, Star, XCircle, History, X, Calendar 
} from 'lucide-react';
import { useAuth } from '../AuthContext';
import { db } from '../firebase';
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';

// IMPORT YOUR LOGO HERE (Adjust the path if your assets folder is located elsewhere)
import logo from '../assets/logo.png';

export default function Orders() {
  const { currentUser } = useAuth();
  const [expandedOrderId, setExpandedOrderId] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [showHistoryModal, setShowHistoryModal] = useState(false);

  // Real-time listener for user's orders
  useEffect(() => {
    if (!currentUser) {
      setLoading(false);
      return;
    }

    const q = query(
      collection(db, 'orders'),
      where('userId', '==', currentUser.uid),
      orderBy('createdAt', 'desc')
    );
    
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const ordersData = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        ordersData.push({
          docId: doc.id,
          ...data
        });
      });
      setOrders(ordersData);
      setLoading(false);
    }, (error) => {
      console.error('Error fetching orders:', error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [currentUser]);

  // Separate active and completed/cancelled orders
  const activeOrders = orders.filter(order => order.status === 'pending' || order.status === 'accepted');
  const orderHistory = orders.filter(order => order.status === 'cancelled' || order.status === 'delivered');

  // Map status to display properties
  const getStatusProperties = (status) => {
    switch(status) {
      case 'pending':
        return {
          icon: Clock,
          color: 'text-amber-700',
          bg: 'bg-amber-50',
          displayStatus: 'Pending Approval',
          statusText: 'Awaiting seller confirmation'
        };
      case 'accepted':
        return {
          icon: Truck,
          color: 'text-blue-700',
          bg: 'bg-blue-50',
          displayStatus: 'Processing',
          statusText: 'Preparing for shipment'
        };
      case 'cancelled':
        return {
          icon: XCircle,
          color: 'text-red-700',
          bg: 'bg-red-50',
          displayStatus: 'Cancelled',
          statusText: 'Order has been cancelled'
        };
      case 'delivered':
        return {
          icon: CheckCircle2,
          color: 'text-green-700',
          bg: 'bg-green-50',
          displayStatus: 'Delivered',
          statusText: 'Order completed successfully'
        };
      default:
        return {
          icon: Package,
          color: 'text-gray-700',
          bg: 'bg-gray-50',
          displayStatus: 'Unknown',
          statusText: 'Status unknown'
        };
    }
  };

  // Generate tracking steps based on status
  const getTrackingSteps = (status, orderDate, deliveryDate) => {
    const steps = [
      { 
        label: 'Order Placed', 
        date: orderDate.split(' ')[0] || 'Completed', 
        completed: true 
      },
      { 
        label: 'Processing', 
        date: status === 'pending' ? 'Pending' : 'In Progress', 
        completed: status !== 'pending',
        active: status === 'pending'
      },
      { 
        label: 'Shipped', 
        date: status === 'accepted' ? 'In Progress' : 'Pending', 
        completed: false,
        active: status === 'accepted'
      },
      { 
        label: 'Delivered', 
        date: deliveryDate || 'Pending', 
        completed: status === 'delivered',
        active: status === 'delivered'
      },
    ];

    // If cancelled, show different steps
    if (status === 'cancelled') {
      return [
        { label: 'Order Placed', date: orderDate.split(' ')[0] || 'Completed', completed: true },
        { label: 'Cancelled', date: 'Cancelled', completed: true, active: true },
      ];
    }

    return steps;
  };

  const toggleTrack = (id) => {
    setExpandedOrderId(expandedOrderId === id ? null : id);
  };

  const handleCompleteAction = (orderId) => {
    alert(`Thank you for confirming Order ${orderId}! Redirecting to reviews...`);
  };

  // Filter orders by search query
  const filteredOrders = activeOrders.filter(order => 
    order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    order.item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fcfcfc] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your orders...</p>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-[#fcfcfc] flex items-center justify-center">
        <div className="text-center">
          <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">Please Log In</h2>
          <p className="text-gray-600">You need to be logged in to view your orders.</p>
          <Link to="/login" className="mt-4 inline-block bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700">
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fcfcfc] font-sans text-gray-900 pb-20">
      <header className="flex items-center justify-between px-8 py-3 bg-white border-b border-gray-200 sticky top-0 z-20">
        <div className="flex items-center space-x-10">
          
          {/* LOGO REPLACED HERE */}
          <div className="flex items-center cursor-pointer">
            <img src={logo} alt="Company Logo" className="h-20 w-auto object-contain" />
          </div>

          <nav className="hidden lg:flex space-x-8 text-sm font-semibold text-gray-500">
            <Link to="/marketplace" className="hover:text-gray-900 pt-4 pb-[18px]">Marketplace</Link>
            <Link to="/orders" className="text-green-700 border-b-2 border-green-700 pb-[18px] pt-4">Orders</Link>
            <Link to="/reviews" className="hover:text-gray-900 pt-4 pb-[18px]">Reviews</Link>
            <Link to="/profile" className="hover:text-gray-900 pt-4 pb-[18px]">Profile</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-[1000px] mx-auto py-12 px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight mb-2">Your Orders</h1>
            <p className="text-gray-500 text-sm">
              {activeOrders.length > 0 
                ? `Tracking ${activeOrders.length} active order${activeOrders.length > 1 ? 's' : ''} • Real-time updates`
                : 'No active orders'}
            </p>
          </div>
          <div className="flex gap-3">
            {orderHistory.length > 0 && (
              <button
                onClick={() => setShowHistoryModal(true)}
                className="bg-gray-800 hover:bg-gray-900 text-white px-6 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition shadow-sm"
              >
                <History className="w-4 h-4" />
                View Order History ({orderHistory.length})
              </button>
            )}
            {activeOrders.length > 0 && (
              <div className="relative w-full md:w-72">
                <input 
                  type="text" 
                  placeholder="Search orders..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-green-600 outline-none shadow-sm transition" 
                />
                <Search className="w-4 h-4 text-gray-400 absolute left-4 top-3" />
              </div>
            )}
          </div>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="bg-white rounded-3xl border border-gray-200 p-12 text-center">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              {activeOrders.length === 0 ? 'No active orders' : 'No matching orders'}
            </h3>
            <p className="text-gray-600 mb-6">
              {activeOrders.length === 0 
                ? 'Start shopping in the marketplace to place your first order!'
                : 'Try adjusting your search query'}
            </p>
            {activeOrders.length === 0 && (
              <Link 
                to="/marketplace" 
                className="inline-flex items-center bg-green-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-700 transition"
              >
                Browse Marketplace
                <ChevronRight className="w-4 h-4 ml-2" />
              </Link>
            )}
          </div>
        ) : (
          <div className="space-y-5">
            {filteredOrders.map((order) => {
              const statusProps = getStatusProperties(order.status);
              const StatusIcon = statusProps.icon;
              const isExpanded = expandedOrderId === order.id;
              const trackingSteps = getTrackingSteps(order.status, order.date, order.deliveryDate);

              return (
                <div key={order.docId} className={`bg-white border transition-all duration-300 rounded-3xl overflow-hidden ${isExpanded ? 'border-green-200 shadow-xl' : 'border-gray-200 shadow-sm'}`}>
                  
                  <div className="p-6">
                    <div className="flex flex-col sm:flex-row gap-6">
                      <img 
                        src={order.item.image} 
                        alt={order.item.name} 
                        className="w-24 h-24 object-cover rounded-2xl border border-gray-100" 
                      />
                      
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">
                              {order.seller.name}
                            </p>
                            <h3 className="text-lg font-bold text-gray-900">{order.item.name}</h3>
                            <p className="text-xs text-gray-500 mt-1">{order.item.category}</p>
                          </div>
                          <div className={`px-3 py-1 flex items-center text-[11px] font-bold rounded-full ${statusProps.bg} ${statusProps.color}`}>
                            <StatusIcon className="w-3 h-3 mr-1.5" /> {statusProps.displayStatus}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-5">
                          <div>
                            <p className="text-[10px] text-gray-400 font-bold uppercase">Order ID</p>
                            <p className="text-sm font-bold">{order.id}</p>
                          </div>
                          <div>
                            <p className="text-[10px] text-gray-400 font-bold uppercase">Quantity</p>
                            <p className="text-sm font-bold">{order.quantity}</p>
                          </div>
                          <div>
                            <p className="text-[10px] text-gray-400 font-bold uppercase">Total</p>
                            <p className="text-sm font-bold text-green-700">{order.amount}</p>
                          </div>
                          <div className="flex items-end">
                            <button 
                              onClick={() => toggleTrack(order.id)}
                              className={`flex items-center text-xs font-black transition-colors ${isExpanded ? 'text-green-700' : 'text-gray-400 hover:text-gray-900'}`}
                            >
                              {isExpanded ? 'Close Details' : 'View Details'} 
                              {isExpanded ? <ChevronDown className="w-4 h-4 ml-1" /> : <ChevronRight className="w-4 h-4 ml-1" />}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="bg-gray-50/50 border-t border-gray-100 p-8 animate-fadeIn">
                      {/* Order Details Section */}
                      <div className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="text-sm font-bold text-gray-900 mb-3">Order Information</h4>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Payment Method:</span>
                              <span className="font-medium">{order.paymentMethod}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Order Date:</span>
                              <span className="font-medium">{order.date}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Expected Delivery:</span>
                              <span className="font-medium">{order.deliveryDate}</span>
                            </div>
                          </div>
                        </div>
                        
                        {order.description && (
                          <div>
                            <h4 className="text-sm font-bold text-gray-900 mb-3">Your Requirements</h4>
                            <p className="text-sm text-gray-700 bg-white rounded-lg p-3 border border-gray-200">
                              {order.description}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Cancellation Reason */}
                      {order.status === 'cancelled' && order.cancelReason && (
                        <div className="mb-8 p-4 bg-red-50 border border-red-100 rounded-lg">
                          <div className="flex items-start gap-2">
                            <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                            <div>
                              <p className="text-sm font-bold text-red-900">Cancellation Reason</p>
                              <p className="text-sm text-red-700 mt-1">{order.cancelReason}</p>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Tracking Section */}
                      <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center text-sm font-bold text-gray-700">
                          <MapPin className="w-4 h-4 mr-2 text-green-600" />
                          Status: <span className="ml-2 font-normal text-gray-500">{statusProps.statusText}</span>
                        </div>
                        {order.status !== 'cancelled' && (
                          <div className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full flex items-center">
                            <Leaf className="w-3 h-3 mr-1" /> Verified Sustainable Shipping
                          </div>
                        )}
                      </div>

                      {/* Progress Steps */}
                      <div className="relative flex justify-between">
                        <div className="absolute top-4 left-0 w-full h-0.5 bg-gray-200 z-0"></div>
                        {trackingSteps.map((step, idx) => (
                          <div key={idx} className="relative z-10 flex flex-col items-center group">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center border-4 border-gray-50 transition-all duration-500 ${
                              step.completed ? 'bg-green-600 shadow-lg shadow-green-200' : 'bg-gray-200'
                            }`}>
                              {step.completed && <CheckCircle2 className="w-4 h-4 text-white" />}
                            </div>
                            <p className={`mt-3 text-[11px] font-black uppercase tracking-tighter ${step.active ? 'text-green-700' : 'text-gray-400'}`}>
                              {step.label}
                            </p>
                            <p className="text-[10px] text-gray-500 font-medium">{step.date}</p>
                          </div>
                        ))}
                      </div>

                      {/* Additional Notes */}
                      {order.note && (
                        <div className="mt-6 pt-6 border-t border-gray-200">
                          <h4 className="text-sm font-bold text-gray-900 mb-2">Additional Notes</h4>
                          <p className="text-sm text-gray-700 bg-white rounded-lg p-3 border border-gray-200">
                            {order.note}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="px-6 py-3 bg-gray-50/30 flex items-center justify-between text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    <span>Placed {order.date}</span>
                    {order.status === 'delivered' ? (
                      <button 
                        onClick={() => handleCompleteAction(order.id)}
                        className="bg-green-600 hover:bg-green-700 text-white px-4 py-1.5 rounded-full flex items-center transition-all shadow-sm active:scale-95"
                      >
                        <Star className="w-3 h-3 mr-1.5 fill-current" />
                        Leave Review
                      </button>
                    ) : order.status === 'cancelled' ? (
                      <span className="flex items-center text-red-600">
                        <XCircle className="w-3 h-3 mr-1" />
                        Order Cancelled
                      </span>
                    ) : (
                      <span className="flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {order.status === 'pending' ? 'Awaiting Approval' : 'In Progress'}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Order History Modal */}
      {showHistoryModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-gray-800 to-gray-700 px-8 py-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-white/10 p-3 rounded-xl">
                  <History className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">Order History</h2>
                  <p className="text-sm text-gray-300 mt-1">{orderHistory.length} completed or cancelled orders</p>
                </div>
              </div>
              <button
                onClick={() => setShowHistoryModal(false)}
                className="text-white/80 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-8 overflow-y-auto max-h-[calc(90vh-120px)]">
              <div className="space-y-4">
                {orderHistory.map((order) => {
                  const statusProps = getStatusProperties(order.status);
                  const StatusIcon = statusProps.icon;

                  return (
                    <div key={order.docId} className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-md transition-shadow">
                      <div className="flex gap-4">
                        <img 
                          src={order.item.image} 
                          alt={order.item.name} 
                          className="w-20 h-20 object-cover rounded-xl border border-gray-100 flex-shrink-0" 
                        />
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h3 className="font-bold text-gray-900 mb-1">{order.item.name}</h3>
                              <p className="text-xs text-gray-500">{order.seller.name}</p>
                            </div>
                            <div className={`px-3 py-1 flex items-center text-[11px] font-bold rounded-full ${statusProps.bg} ${statusProps.color} flex-shrink-0`}>
                              <StatusIcon className="w-3 h-3 mr-1.5" /> {statusProps.displayStatus}
                            </div>
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                            <div>
                              <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Order ID</p>
                              <p className="font-semibold">{order.id}</p>
                            </div>
                            <div>
                              <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Date</p>
                              <p className="font-semibold">{order.date}</p>
                            </div>
                            <div>
                              <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Quantity</p>
                              <p className="font-semibold">{order.quantity}</p>
                            </div>
                            <div>
                              <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Total</p>
                              <p className="font-semibold text-green-700">{order.amount}</p>
                            </div>
                          </div>

                          {/* Cancellation Reason in History */}
                          {order.status === 'cancelled' && order.cancelReason && (
                            <div className="mt-4 p-3 bg-red-50 border border-red-100 rounded-lg">
                              <div className="flex items-start gap-2">
                                <XCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                                <div>
                                  <p className="text-xs font-bold text-red-900">Cancellation Reason</p>
                                  <p className="text-xs text-red-700 mt-1">{order.cancelReason}</p>
                                </div>
                              </div>
                            </div>
                          )}

                          {/* Delivery Confirmation */}
                          {order.status === 'delivered' && (
                            <div className="mt-4 flex items-center justify-between">
                              <div className="flex items-center gap-2 text-xs text-green-700">
                                <CheckCircle2 className="w-4 h-4" />
                                <span className="font-medium">Delivered on {order.deliveryDate}</span>
                              </div>
                              <button 
                                onClick={() => handleCompleteAction(order.id)}
                                className="bg-green-600 hover:bg-green-700 text-white px-4 py-1.5 rounded-full flex items-center transition-all shadow-sm text-xs font-bold"
                              >
                                <Star className="w-3 h-3 mr-1.5 fill-current" />
                                Leave Review
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {orderHistory.length === 0 && (
                <div className="text-center py-12">
                  <History className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-gray-900 mb-2">No Order History</h3>
                  <p className="text-gray-600">Your completed and cancelled orders will appear here</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}