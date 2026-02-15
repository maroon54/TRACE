// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBx4sOeomE-l8N-OyJFvyKRxCpLQi-xNVE",
  authDomain: "maroon5-a27f9.firebaseapp.com",
  projectId: "maroon5-a27f9",
  storageBucket: "maroon5-a27f9.firebasestorage.app",
  messagingSenderId: "483161132036",
  appId: "1:483161132036:web:3928ec9a702d232c267951",
  measurementId: "G-8QY6KH2XHY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize and export Auth
export const auth = getAuth(app);

// Initialize and export Firestore
export const db = getFirestore(app);

export default app;