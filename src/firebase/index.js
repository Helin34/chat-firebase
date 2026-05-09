// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth,GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAx0E6WjcMSROJRvYKEY2SeBK5DXBkoPno",
  authDomain: "firbase-chat-f84af.firebaseapp.com",
  projectId: "firbase-chat-f84af",
  storageBucket: "firbase-chat-f84af.firebasestorage.app",
  messagingSenderId: "474678988384",
  appId: "1:474678988384:web:a022ca78840f4b09f8fd05"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth=getAuth(app);

export const provider=new GoogleAuthProvider();

export const db=getFirestore(app);