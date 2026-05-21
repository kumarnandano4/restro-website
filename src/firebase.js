import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyClV_udez60BZyswGt52d_bF-PEoG0urvw",
  authDomain: "nandan-81904.firebaseapp.com",
  projectId: "nandan-81904",
  storageBucket: "nandan-81904.firebasestorage.app",
  messagingSenderId: "899725816312",
  appId: "1:899725816312:web:b12904957b2ad8463a260d",
  measurementId: "G-W7M07LZ88Z"
};

const app = initializeApp(firebaseConfig);

const analytics = getAnalytics(app);

export const auth = getAuth(app);