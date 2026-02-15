import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase'; 

export default function ProtectedRoute({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Listen to see if the user logs in or out
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false); 
    });

    return () => unsubscribe();
  }, []);

  // Show a loading spinner while checking Firebase
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8fcf9]">
        <div className="w-10 h-10 border-4 border-[#0B823B] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // If no user is found, kick them back to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // If logged in, let them see the page!
  return children;
}