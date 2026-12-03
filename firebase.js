import { initializeApp } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyA--loCWICL9-devQL51tvJPU5LrO17Ozk",
  authDomain: "form-and-value-academy-portal.firebaseapp.com",
  projectId: "form-and-value-academy-portal",
  storageBucket: "form-and-value-academy-portal.firebasestorage.app",
  messagingSenderId: "1080392859861",
  appId: "1:1080392859861:web:8da97b320131213ca8a25c"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };