// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAP241ePu4tCZx2q65VsHZysj-j-X1copY",
  authDomain: "sabine-finanztracker.firebaseapp.com",
  projectId: "sabine-finanztracker",
  storageBucket: "sabine-finanztracker.firebasestorage.app",
  messagingSenderId: "376272790867",
  appId: "1:376272790867:web:dd4e07ce06adf910ad6da6"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);