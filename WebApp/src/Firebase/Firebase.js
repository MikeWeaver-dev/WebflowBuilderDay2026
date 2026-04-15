
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getAuth} from "firebase/auth"
import { getFirestore } from "firebase/firestore";

// Firebase configuration for Webflow Website Finder
// Note: Project ID references "aichef" — this is the Firebase project name, not the app name
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "aichef-9981b.firebaseapp.com",
  projectId: "aichef-9981b",
  storageBucket: "aichef-9981b.firebasestorage.app",
  messagingSenderId: "890672915174",
  appId: "1:890672915174:web:2d49b1a2936d4e8f9d1127",
  measurementId: "G-WSZ8S31S17"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app)
const db = getFirestore(app); 

export {app, auth, db}
