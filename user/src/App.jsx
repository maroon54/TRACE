import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './AuthContext';
import ProtectedRoute from './ProtectedRoute';

// Public & Auth Pages
import SignUp from './pages/SignUp'; 
import Login from './pages/Login';
import ForgotPassword from './pages/ForgotPassword';
import Platform from './pages/Platform';
import Solutions from './pages/Solutions';
import Resources from './pages/Resources';

// Buyer / Admin Pages
import Marketplace from './pages/Marketplace';
import Orders from './pages/Orders';
import Reviews from './pages/Reviews'; // This is for the Buyer View
import Profile from './pages/Profile';

// Seller Portal Pages
import Seller from './pages/Seller';             
import Seller1 from './pages/Seller1';           
import Listing from './pages/Listing';           
import OrderSeller from './pages/OrderSeller';   
import ProfileSeller from './pages/ProfileSeller'; 
import Analytics from './pages/Analytics';
import Ratings from './pages/Ratings'; // This is for the Seller View

function App() {
  const [allListings, setAllListings] = useState([
    {
      id: 1,
      sku: 'SKU-8492',
      title: 'Recycled HDPE Pellets',
      price: '₱3,400.00',
      stock: '5 Tons',
      status: 'Active',
      condition: 'green',
      image: 'https://images.unsplash.com/photo-1536939459926-301728717817?auto=format&fit=crop&q=80&w=400'
    },
    {
      id: 2,
      sku: 'SKU-1024',
      title: 'Aluminum Scrap',
      price: '₱12,000.00',
      stock: '2 Tons',
      status: 'Pending',
      condition: 'yellow',
      image: 'https://images.unsplash.com/photo-1558611997-6cb31e3b6f2e?auto=format&fit=crop&q=80&w=400'
    }
  ]);

  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* --- Public Routes --- */}
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          
          <Route path="/platform" element={<Platform />} /> 
          <Route path="/solutions" element={<Solutions />} /> 
          <Route path="/resources" element={<Resources />} /> 

          {/* --- Buyer Protected Routes --- */}
          <Route path="/marketplace" element={<ProtectedRoute><Marketplace /></ProtectedRoute>} /> 
          <Route path="/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} /> 
          
          {/* BUYER REVIEWS PATH */}
          <Route path="/reviews" element={<ProtectedRoute><Reviews /></ProtectedRoute>} /> 
          
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} /> 

          {/* --- Seller Protected Routes --- */}
          <Route path="/seller" element={<ProtectedRoute><Seller /></ProtectedRoute>} /> 
          <Route path="/seller1" element={<ProtectedRoute><Seller1 /></ProtectedRoute>} /> 
          <Route path="/seller-orders" element={<ProtectedRoute><OrderSeller /></ProtectedRoute>} /> 
          <Route path="/seller-profile" element={<ProtectedRoute><ProfileSeller /></ProtectedRoute>} /> 
          <Route path="/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} /> 
          
          {/* SELLER RATINGS PATH - Directed here when clicking 'Ratings' in Seller Sidebar */}
          <Route path="/ratings" element={<ProtectedRoute><Ratings /></ProtectedRoute>} /> 
          
          <Route 
            path="/listing" 
            element={
              <ProtectedRoute>
                <Listing allListings={allListings} setAllListings={setAllListings} />
              </ProtectedRoute>
            } 
          /> 
          
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;