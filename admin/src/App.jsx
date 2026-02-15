import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';

// Pages
import AdminLogin from './pages/AdminLogin'; 
import AdminHome from './pages/AdminHome'; 
import AdminUsers from './pages/AdminUsers';
import AdminMarket from './pages/AdminMarket';
import AdminOrders from './pages/AdminOrders'; // Import the new Orders page
import AdminHistory from './pages/AdminHistory';
import AdminSettings from './pages/AdminSettings';
import Sidebar from './pages/Sidebar'; 

// Components
import ProtectedRoute from './components/ProtectedRoute';

import './App.css';

const DashboardLayout = () => (
  <div className="flex h-screen bg-[#F8FAFC] overflow-hidden">
    <Sidebar />
    <div className="flex-1 overflow-y-auto">
      <Outlet />
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<AdminLogin />} />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        <Route 
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<AdminHome />} />
          <Route path="/users" element={<AdminUsers />} />
          <Route path="/listings" element={<AdminMarket />} />
          <Route path="/orders" element={<AdminOrders />} /> {/* New Orders route */}
          <Route path="/history" element={<AdminHistory />} />
          <Route path="/settings" element={<AdminSettings />} />
        </Route>

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Router>
  );
}

export default App;