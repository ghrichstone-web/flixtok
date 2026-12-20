import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyD0x4nP4PMtq9kcoGCRjYjsUgMdhHcZ_Tg",
  authDomain: "flixtok-7c2b3.firebaseapp.com",
  projectId: "flixtok-7c2b3",
  storageBucket: "flixtok-7c2b3.firebasestorage.app",
  messagingSenderId: "656777887546",
  appId: "1:656777887546:web:1f0693c153f02b2c11da03",
  measurementId: "G-6BT8JKZHTS"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);