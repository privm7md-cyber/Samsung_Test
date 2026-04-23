// ============================================================
//  firebase.js  —  Firebase v10 Modular Initialization
//  ضع هذا الملف في نفس مجلد repair.html
// ============================================================

import { initializeApp }  from 'https://www.gstatic.com/firebasejs/10.9.0/firebase-app.js';
import { getFirestore }   from 'https://www.gstatic.com/firebasejs/10.9.0/firebase-firestore.js';

// ✏️  إعدادات المشروع: (أدخلها هنا - قمت بلصق الكونفينج الذي أرسلته)
const firebaseConfig = {
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  apiKey: "AIzaSyDcLaPT4ymWjqQ76lAeXaRFUrIHdcgR4X8",
  authDomain: "contact-lg.firebaseapp.com",
  projectId: "contact-lg",
  storageBucket: "contact-lg.firebasestorage.app",
  messagingSenderId: "1007440567921",
  appId: "1:1007440567921:web:d19b812c5da5f87ecf45d0",
  measurementId: "G-ZG66H6CTNB"
};

let db;
try {
  const app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  // Helpful log for debugging — remove in production if desired
  console.log('Firebase initialized (firebase.js) — projectId:', firebaseConfig.projectId || '(not set)');
} catch (err) {
  console.error('Failed to initialize Firebase (firebase.js):', err);
  db = undefined;
}

export { db };

