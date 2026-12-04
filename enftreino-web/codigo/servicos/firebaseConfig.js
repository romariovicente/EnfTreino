import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

export const firebaseConfig = {
  apiKey: "AIzaSyDPWODqHHvOzDE8d0YR9-SXi8n0oKgPO4A",
  authDomain: "enftreino-demo.firebaseapp.com",
  projectId: "enftreino-demo",
  storageBucket: "enftreino-demo.firebasestorage.app",
  messagingSenderId: "122108485715",
  appId: "1:122108485715:web:d88f4070e30c72a45766a6"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);