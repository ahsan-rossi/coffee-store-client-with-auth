// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD3f9q6ib5_aVGOmw4V1qU01NH-fqZFwHU",
  authDomain: "coffee-store-v1-7b532.firebaseapp.com",
  projectId: "coffee-store-v1-7b532",
  storageBucket: "coffee-store-v1-7b532.firebasestorage.app",
  messagingSenderId: "6496788548",
  appId: "1:6496788548:web:a0a5f933174e0da6921c11"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);