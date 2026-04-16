import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBYAU38Pqi8T3Pkq626g-93-mC6wdJtiAg",
  authDomain: "web-app-f03de.firebaseapp.com",
  projectId: "web-app-f03de",
  storageBucket: "web-app-f03de.appspot.com", // ✅ FIXED
  messagingSenderId: "107840768613",
  appId: "1:107840768613:web:927378aaaad26a499ad48c"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);