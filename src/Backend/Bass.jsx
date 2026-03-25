// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD0Hs7_LgoppNbO-S2AJufmDX3vRV5wEyE",
  authDomain: "myecart-e8808.firebaseapp.com",
  projectId: "myecart-e8808",
  storageBucket: "myecart-e8808.firebasestorage.app",
  messagingSenderId: "495170285361",
  appId: "1:495170285361:web:e134042c21de4aae678a10",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const _Auth = getAuth(app);
export const _DB = getFirestore(app);
