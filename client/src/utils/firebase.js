// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth,GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "interview-iq-af2d0.firebaseapp.com",
  projectId: "interview-iq-af2d0",
  storageBucket: "interview-iq-af2d0.firebasestorage.app",
  messagingSenderId: "342961975287",
  appId: "1:342961975287:web:8472b767fe3229bfdd48f2",
  measurementId: "G-3VY56V7QPV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth=getAuth(app)

const provider=new GoogleAuthProvider()

export {auth,provider}