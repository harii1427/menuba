import { initializeApp, getApps, type FirebaseOptions } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig: FirebaseOptions = {
  apiKey: "AIzaSyC3_BV_XXkzUmrwNBDQUPU3L0EX97jTNv8",
  authDomain: "multi-tier-hotel-menu-app.firebaseapp.com",
  projectId: "multi-tier-hotel-menu-app",
  storageBucket: "multi-tier-hotel-menu-app.firebasestorage.app",
  messagingSenderId: "211691471311",
  appId: "1:211691471311:web:abe09cd896986c82ac12ba",
  measurementId: "G-G47VRW4Q1Z"
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, auth, db, storage };
