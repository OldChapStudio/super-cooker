import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBlS7UwNdWy8kaA-BkpaCUY19eobAI64TY",
  authDomain: "super-cooker-ef246.firebaseapp.com",
  projectId: "super-cooker-ef246",
  storageBucket: "super-cooker-ef246.firebasestorage.app",
  messagingSenderId: "480454700554",
  appId: "1:480454700554:web:7ed2e4ed0454404678f9f3"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);
export const storage = getStorage(app);
