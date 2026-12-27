// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA9duxRF8sWpS4jG91Rk7gSuk4PdWqgNC4",
  authDomain: "bima-foods.firebaseapp.com",
  projectId: "bima-foods",
  storageBucket: "bima-foods.firebasestorage.app",
  messagingSenderId: "849355141754",
  appId: "1:849355141754:web:8ee532620ac2b9e1f881c3",
  measurementId: "G-6MFMZMG7L3",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
