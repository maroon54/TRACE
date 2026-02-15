import React, { useState, useEffect } from 'react';
import { Search, Download, ExternalLink, Clock, CheckCircle2, AlertCircle, ArrowUpRight, ArrowDownLeft, FileText, Filter, XCircle } from 'lucide-react';
import { db } from '../firebase';
import { collection, query, onSnapshot, orderBy } from 'firebase/firestore';

export default function AdminHistory() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // Real-time listener for orders connected to Firebase
  useEffect(() => {
    const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
    
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const ordersData = [];
      querySnapshot.forEach((doc) => {
        ordersData.push({
          docId: doc.id,
          ...doc.data()
        });
      });
      setTransactions(ordersData);
      setLoading(false);
    }, (error) => {
      console.error('Error fetching history:', error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Helper to format Firebase timestamp or string into "Oct 28, 2024" format
  const formatDate = (dateVal) => {
    if (!dateVal) return 'Unknown Date';
    let d = dateVal.toDate ? dateVal.toDate() : new Date(dateVal);
    if (isNaN(d)) return String(dateVal); // fallback if it's just a raw string
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  // Helper to get status styling and icon
  const getStatusDisplay = (status) => {
    const s = (status || '').toLowerCase();
    if (s === 'accepted' || s === 'completed') {
      return { label: 'Completed', color: 'text-[#008236]', icon: <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" /> };
    } else if (s === 'pending') {
      return { label: 'Processing', color: 'text-amber-600', icon: <Clock className="w-3.5 h-3.5 mr-1.5" /> };
    } else if (s === 'cancelled' || s === 'rejected') {
      return { label: 'Cancelled', color: 'text-red-600', icon: <XCircle className="w-3.5 h-3.5 mr-1.5" /> };
    }
    return { label: status || 'Unknown', color: 'text-gray-500', icon: <AlertCircle className="w-3.5 h-3.5 mr-1.5" /> };
  };

  // Filter transactions based on search
  const filteredTransactions = transactions.filter(txn => {
    const searchStr = searchTerm.toLowerCase();
    const itemName = (txn.item?.name || txn.itemName || '').toLowerCase();
    const buyerName = (txn.buyer?.name || txn.buyerName || '').toLowerCase();
    const docId = txn.docId.toLowerCase();
    return itemName.includes(searchStr) || buyerName.includes(searchStr) || docId.includes(searchStr);
  });

  if (loading) {
    return (
      <div className="flex-1 bg-[#F9FBFA] min-h-screen flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-[#008236] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1 bg-[#F9FBFA] min-h-screen font-sans antialiased p-10">
      
      {/* Header Section */}
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Transaction History</h1>
          <p className="text-sm text-gray-500 mt-1">Review all escrow payments and material exchanges.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white border border-gray-200 text-gray-600 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-50 transition-all shadow-sm">
            <Filter className="w-4 h-4" /> Filter
          </button>
          <button className="flex items-center gap-2 bg-[#008236] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#00682b] transition-all shadow-sm shadow-[#008236]/20">
            <Download className="w-4 h-4" /> Export CSV
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
        
        {/* Table Toolbar */}
        <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-white">
          <div className="relative w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search by ID, material, or buyer..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#F9FBFA] border border-gray-200 rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-[#008236]/20 focus:border-[#008236] outline-none transition-all"
            />
          </div>
          <div className="flex items-center gap-6 text-sm font-bold text-gray-400">
            <span className="text-[#008236] border-b-2 border-[#008236] pb-1 cursor-pointer">All Activity</span>
            <span className="hover:text-gray-900 pb-1 cursor-pointer transition-colors">Credits In</span>
            <span className="hover:text-gray-900 pb-1 cursor-pointer transition-colors">Debits Out</span>
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F9FBFA] border-b border-gray-100">
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Transaction ID & Date</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Material Details</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Amount & Party</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredTransactions.map((txn) => {
                const statusDisplay = getStatusDisplay(txn.status);
                // Generating a clean TXN ID from Firestore docId
                const shortId = `TXN-${txn.docId.slice(0, 5).toUpperCase()}`;
                
                return (
                  <tr key={txn.docId} className="hover:bg-[#F9FBFA]/50 transition-colors group">
                    <td className="px-6 py-5">
                      <div className="flex flex-col">
                        <span className="font-bold text-gray-900 text-sm flex items-center gap-2">
                          {shortId} 
                          <ExternalLink className="w-3 h-3 text-gray-300 group-hover:text-[#008236] transition-colors cursor-pointer" />
                        </span>
                        <span className="text-xs text-gray-500 font-medium mt-1">{formatDate(txn.createdAt || txn.date)}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#E6F2EB] flex items-center justify-center border border-white shadow-sm">
                          <ArrowDownLeft className="w-4 h-4 text-[#008236]" />
                        </div>
                        <div className="flex flex-col">
                          <span className="font-bold text-gray-900 text-sm">{txn.item?.name || txn.itemName || 'Unknown Item'}</span>
                          <span className="text-xs text-gray-400 font-bold uppercase mt-0.5">Quantity: {txn.quantity || 'N/A'}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex flex-col">
                        {/* CHANGED TO PESO SYMBOL HERE */}
                        <span className="font-bold text-gray-900 text-sm">
                          {txn.amount ? (txn.amount.toString().includes('₱') ? txn.amount : `₱${txn.amount.toString().replace('$', '')}`) : '₱0.00'}
                        </span>
                        <span className="text-xs text-gray-500 font-medium mt-1">From: <span className="text-gray-700 font-bold">{txn.buyer?.name || txn.buyerName || 'Unknown Buyer'}</span></span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="inline-flex items-center px-2.5 py-1 rounded-md bg-gray-50 border border-gray-100">
                        <span className={`flex items-center text-xs font-bold ${statusDisplay.color}`}>
                          {statusDisplay.icon}
                          {statusDisplay.label}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <button className="inline-flex items-center gap-2 px-3 py-1.5 text-[11px] font-bold text-gray-400 bg-gray-50 rounded-lg hover:text-[#008236] hover:bg-[#E6F2EB] border border-gray-100 transition-all">
                        <FileText className="w-3.5 h-3.5" /> INVOICE
                      </button>
                    </td>
                  </tr>
                );
              })}
              
              {filteredTransactions.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center text-gray-400 text-sm">
                    No transactions found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          
          {/* Footer / Pagination */}
          <div className="bg-[#F9FBFA] px-6 py-4 border-t border-gray-100 flex justify-between items-center">
              <p className="text-[11px] text-gray-400 font-medium italic">Showing {filteredTransactions.length} transaction(s)</p>
              <div className="flex gap-2">
                  <button className="px-3 py-1 text-xs font-bold text-gray-400 hover:text-[#008236]">Previous</button>
                  <button className="px-3 py-1 text-xs font-bold text-white bg-[#008236] rounded shadow-sm">1</button>
                  <button className="px-3 py-1 text-xs font-bold text-gray-400 hover:text-[#008236]">Next</button>
              </div>
          </div>
        </div>
      </div>
    </div>
  );
}