/* 
  SSCode VLSI Lab - Firebase Configuration 
  
  Setup Instructions:
  1. Go to Firebase Console (console.firebase.google.com).
  2. Create a new project.
  3. Add a Web App.
  4. Copy the config object below.
  5. Enable Authentication (Google Sign-in).
  6. Enable Firestore Database.
*/

// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-analytics.js";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore.js";

// Your web app's Firebase configuration
// REPLACE THESE VALUES WITH YOUR REAL FIREBASE CONFIG
const firebaseConfig = {
  apiKey: "AIzaSyCk3NFXQI9jn5L948b6yDdnQqXoR8C4QA4",
  authDomain: "sscodevlsilab.firebaseapp.com",
  projectId: "sscodevlsilab",
  storageBucket: "sscodevlsilab.firebasestorage.app",
  messagingSenderId: "401494771570",
  appId: "1:401494771570:web:58bff2407244c3a1b37feb",
  measurementId: "G-7C84NQP7R0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);
const provider = new GoogleAuthProvider();

// Export for use in other files
export { auth, db, provider, signInWithPopup };

/* 
  Usage Example:
  import { auth, provider, signInWithPopup } from './firebase.js';

  document.getElementById('login-btn').addEventListener('click', () => {
    signInWithPopup(auth, provider)
      .then((result) => {
        const user = result.user;
        console.log("Logged in as:", user.displayName);
      }).catch((error) => {
        console.error("Login failed:", error);
      });
  });
*/
