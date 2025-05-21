// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth"; 
import { getFirestore } from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAYNQQtXfAati45e4wAZ_omxySVJ7NeLFk",
  authDomain: "rent-car-d82a4.firebaseapp.com",
  projectId: "rent-car-d82a4",
  storageBucket: "rent-car-d82a4.firebasestorage.app",
  messagingSenderId: "904759205520",    
  appId: "1:904759205520:web:46dba4555345148d0dc215",
  measurementId: "G-7PC2LGVS68"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);