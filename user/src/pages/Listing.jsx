import React, { useState, useRef, useEffect } from 'react'; // ADDED useEffect
import Sidebar from './Sidebar'; 
import { 
  Plus, Search, Edit3, Trash2, 
  CheckCircle2, Clock, AlertCircle, X, Camera, Loader2 
} from 'lucide-react';

// --- FIREBASE IMPORTS ---
import { db } from '../firebase';
import { collection, addDoc, updateDoc, doc, deleteDoc, onSnapshot } from 'firebase/firestore'; // ADDED onSnapshot

export default function Listing({ onNavigate, allListings, setAllListings }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  // --- NEW: FIREBASE REAL-TIME FETCHING ---
  // Kani nga block maoy mo-fetch sa data ug pictures inig refresh nimo
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'listings'), (snapshot) => {
      const fetchedListings = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      
      // I-update ang listahan gamit ang data gikan sa database
      setAllListings(fetchedListings);
    }, (error) => {
      console.error("Error fetching listings:", error);
    });

    // Cleanup listener when component closes
    return () => unsubscribe();
  }, [setAllListings]);

  // --- FIREBASE: Update Status ---
  const handleStatusChange = async (id, newStatus) => {
    try {
      const itemRef = doc(db, 'listings', id);
      await updateDoc(itemRef, { status: newStatus });
      // No need to manually update state here anymore because onSnapshot will automatically detect the change!
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const handleEditClick = (item) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleAddNewClick = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  // --- FIREBASE: Save or Update Item ---
  const handleSaveItem = async (itemData) => {
    try {
      if (editingItem) {
        // Update existing document in Firebase
        const itemRef = doc(db, 'listings', itemData.id);
        await updateDoc(itemRef, itemData);
      } else {
        // Add new document to Firebase
        const newItem = {
          ...itemData,
          sku: `SKU-${Math.floor(1000 + Math.random() * 9000)}`,
          stock: "0 kg",
          createdAt: new Date()
        };
        
        await addDoc(collection(db, 'listings'), newItem);
      }
      // onSnapshot handles updating the UI automatically!
      setIsModalOpen(false);
      setEditingItem(null);
    } catch (error) {
      console.error("Error saving item:", error);
    }
  };

  // --- FIREBASE: Delete Item ---
  const handleDeleteItem = async (id) => {
    try {
      await deleteDoc(doc(db, 'listings', id));
      // onSnapshot handles removing it from the UI automatically!
    } catch (error) {
      console.error("Error deleting item:", error);
    }
  };

  const filteredListings = allListings?.filter(item => {
    const matchesFilter = activeFilter === 'All' || item.status === activeFilter;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  }) || [];

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      <Sidebar activePage="listings" onNavigate={onNavigate} />

      <main className="flex-1 flex flex-col h-full overflow-hidden">
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8">
            <h2 className="text-xl font-bold text-slate-800">My Listings</h2>
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-900">Eco Corp Ltd.</p>
                <p className="text-xs text-[#008236] font-semibold bg-[#008236]/10 px-2 py-0.5 rounded-full inline-block">Verified Seller</p>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=100&h=100&q=80" 
                alt="Profile" 
                className="w-10 h-10 rounded-full border-2 border-slate-200"
              />
            </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 bg-slate-50">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                    <div className="flex bg-white p-1 rounded-xl border border-slate-200 w-fit shadow-sm">
                        {['All', 'Active', 'Pending', 'Out of Stock'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveFilter(tab)}
                                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                                    activeFilter === tab 
                                    ? 'bg-[#008236] text-white shadow-md' 
                                    : 'text-slate-500 hover:text-slate-800'
                                }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                    <div className="relative w-full md:w-80">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                            type="text" 
                            placeholder="Search inventory..." 
                            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#008236] transition-all shadow-sm" 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredListings.map(item => (
                      <ListingCard 
                        key={item.id} 
                        item={item} 
                        onStatusChange={handleStatusChange}
                        onEdit={() => handleEditClick(item)}
                        onDelete={() => handleDeleteItem(item.id)}
                      />
                    ))}
                    <button onClick={handleAddNewClick} className="border-2 border-dashed border-slate-300 rounded-2xl flex flex-col items-center justify-center min-h-[450px] hover:bg-[#008236]/5 transition-all group">
                        <Plus size={32} className="text-[#008236] mb-2 group-hover:scale-110 transition-transform" />
                        <span className="font-bold text-slate-600">Add New Item</span>
                    </button>
                </div>
            </div>
        </div>
      </main>

      {isModalOpen && (
        <ItemModal 
          item={editingItem} 
          onClose={() => setIsModalOpen(false)} 
          onSave={handleSaveItem}
        />
      )}
    </div>
  );
}

// --- MODAL AND CARD COMPONENTS (No changes needed here, just keep them as they were) ---

function ItemModal({ item, onClose, onSave }) {
  const [formData, setFormData] = useState(item || {
    title: '',
    price: '₱',
    condition: 'green',
    status: 'Active',
    image: '' 
  });
  
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  const conditions = [
    { key: 'green', label: 'Good as New', color: 'bg-green-500' },
    { key: 'yellow', label: 'Cleaning', color: 'bg-yellow-400' },
    { key: 'orange', label: 'Required Repair', color: 'bg-orange-500' },
    { key: 'red', label: 'Severely Damaged', color: 'bg-red-600' },
  ];

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsUploading(true);
    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", "maroon5"); 
    data.append("cloud_name", "djhtu0rzz");

    try {
      const response = await fetch(`https://api.cloudinary.com/v1_1/djhtu0rzz/image/upload`, {
        method: "POST",
        body: data,
      });
      
      const uploadedImage = await response.json();
      setFormData({ ...formData, image: uploadedImage.secure_url });
    } catch (error) {
      console.error("Error uploading image to Cloudinary:", error);
      alert("Failed to upload image.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="p-6 border-b flex justify-between items-center bg-white">
          <h3 className="text-xl font-bold text-slate-800">{item ? 'Edit Item' : 'Create New Listing'}</h3>
          <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-slate-600">
            <X size={20}/>
          </button>
        </div>
        <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Item Image</label>
            <div 
              onClick={() => !isUploading && fileInputRef.current.click()}
              className={`relative h-40 w-full bg-slate-100 rounded-xl border-2 border-dashed border-slate-300 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 overflow-hidden ${isUploading ? 'opacity-70 pointer-events-none' : ''}`}
            >
              {isUploading ? (
                <>
                  <Loader2 size={32} className="text-[#008236] mb-2 animate-spin" />
                  <span className="text-xs font-bold text-slate-500">Uploading to Cloudinary...</span>
                </>
              ) : formData.image ? (
                <img src={formData.image} className="w-full h-full object-cover" alt="Preview" />
              ) : (
                <>
                  <Camera size={32} className="text-slate-400 mb-2" />
                  <span className="text-xs font-bold text-slate-500">Click to upload photo</span>
                </>
              )}
              <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageChange} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Item Name</label>
              <input 
                type="text"
                placeholder="e.g. Copper Scrap"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-[#008236] font-semibold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Price (PHP)</label>
              <input 
                type="text"
                value={formData.price}
                onChange={(e) => setFormData({...formData, price: e.target.value})}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-[#008236] font-semibold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Initial Status</label>
              <select 
                value={formData.status}
                onChange={(e) => setFormData({...formData, status: e.target.value})}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold outline-none focus:ring-2 focus:ring-[#008236] appearance-none"
              >
                <option value="Active">Active</option>
                <option value="Pending">Pending</option>
                <option value="Out of Stock">Out of Stock</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Item Condition</label>
            <div className="grid grid-cols-2 gap-2">
              {conditions.map((c) => (
                <button
                  key={c.key}
                  type="button"
                  onClick={() => setFormData({...formData, condition: c.key})}
                  className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all ${formData.condition === c.key ? 'border-[#008236] bg-[#008236]/10' : 'border-slate-100 bg-slate-50 hover:bg-white hover:border-slate-200'}`}
                >
                  <div className={`w-3 h-3 rounded-full ${c.color}`} />
                  <span className={`text-[11px] font-bold ${formData.condition === c.key ? 'text-[#008236]' : 'text-slate-700'}`}>{c.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="p-6 bg-slate-50 border-t flex gap-3">
          <button onClick={onClose} className="flex-1 py-3 font-bold text-slate-500 hover:text-slate-700 transition-colors">Cancel</button>
          <button 
            onClick={() => onSave(formData)} 
            disabled={isUploading || !formData.image} 
            className="flex-1 py-3 bg-[#008236] disabled:bg-slate-300 text-white rounded-xl font-bold shadow-lg shadow-green-200 hover:bg-[#00692b] transition-all"
          >
            {item ? 'Save Changes' : 'Add Item'}
          </button>
        </div>
      </div>
    </div>
  );
}

function ListingCard({ item, onStatusChange, onEdit, onDelete }) {
  const statusStyles = {
    'Active': { badge: 'bg-[#008236]/10 text-[#008236]' },
    'Pending': { badge: 'bg-yellow-100 text-yellow-700' },
    'Out of Stock': { badge: 'bg-red-100 text-red-700' }
  };

  const conditionMap = {
    green: { color: 'bg-green-500', label: 'Good as New' },
    yellow: { color: 'bg-yellow-400', label: 'Cleaning' },
    orange: { color: 'bg-orange-500', label: 'Required Repair' },
    red: { color: 'bg-red-600', label: 'Severely Damaged' }
  };

  const activeCondition = conditionMap[item.condition] || conditionMap.green;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow">
      <div className="relative h-44">
        <img src={item.image || 'https://via.placeholder.com/400x300?text=No+Image'} alt={item.title} className="w-full h-full object-cover" />
        <div className="absolute top-3 left-3 flex items-center gap-2 bg-white/95 backdrop-blur-sm px-2.5 py-1.5 rounded-lg shadow-sm border border-slate-100">
           <div className={`w-2.5 h-2.5 rounded-full ${activeCondition.color}`} />
           <span className="text-[10px] font-bold text-slate-800 whitespace-nowrap uppercase tracking-tight">{activeCondition.label}</span>
        </div>
        <span className={`absolute top-3 right-3 px-2 py-1 rounded-md text-[10px] font-extrabold uppercase tracking-wider ${statusStyles[item.status]?.badge || statusStyles.Active.badge}`}>
          {item.status}
        </span>
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <div className="mb-4">
          <div className="flex justify-between items-start mb-1">
             <p className="text-[10px] font-mono text-slate-400">{item.sku}</p>
             <p className="text-sm font-bold text-[#008236]">{item.price}</p>
          </div>
          <h3 className="font-bold text-slate-900 text-lg leading-tight">{item.title}</h3>
        </div>
        
        <div className="grid grid-cols-2 gap-2 mb-2">
          <button onClick={onEdit} className="flex items-center justify-center gap-2 py-2 rounded-xl border border-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-50 transition-colors">
            <Edit3 size={14} className="text-slate-400" /> Edit
          </button>
          <button onClick={onDelete} className="flex items-center justify-center gap-2 py-2 rounded-xl border border-red-50 bg-red-50/30 text-red-600 text-xs font-bold hover:bg-red-50 transition-colors">
            <Trash2 size={14} /> Delete
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2">
           <button 
             onClick={() => onStatusChange(item.id, 'Pending')}
             className={`flex items-center justify-center gap-2 py-2 rounded-xl border text-[10px] font-bold transition-colors ${item.status === 'Pending' ? 'bg-yellow-50 border-yellow-200 text-yellow-700' : 'bg-white border-slate-100 text-slate-500 hover:bg-slate-50'}`}
           >
            <Clock size={14} /> Pending
          </button>
          <button 
            onClick={() => onStatusChange(item.id, 'Out of Stock')}
            className={`flex items-center justify-center gap-2 py-2 rounded-xl border text-[10px] font-bold transition-colors ${item.status === 'Out of Stock' ? 'bg-red-50 border-red-200 text-red-700' : 'bg-white border-slate-100 text-slate-500 hover:bg-slate-50'}`}
          >
            <AlertCircle size={14} /> Out of Stock
          </button>
          <button 
            onClick={() => onStatusChange(item.id, 'Active')}
            className={`flex items-center justify-center gap-2 py-2 rounded-xl border text-[10px] font-bold transition-colors col-span-2 ${item.status === 'Active' ? 'bg-[#008236]/10 border-green-200 text-[#008236]' : 'bg-white border-slate-100 text-slate-500 hover:bg-slate-50'}`}
          >
            <CheckCircle2 size={14} /> Mark as Active
          </button>
        </div>
      </div>
    </div>
  );
}