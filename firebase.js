import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { getDatabase, ref, set } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBziCLeNBPX5yq-XhaDAk6DPubSowKpA1g",
  authDomain: "pics1word-game-587e5.firebaseapp.com",
  projectId: "pics1word-game-587e5",
  storageBucket: "pics1word-game-587e5.firebasestorage.app",
  messagingSenderId: "219786156041",
  appId: "1:219786156041:web:6a9968957ae97b3e7f40d8"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export { db };   

window.db = db;
window.ref = ref;
window.set = set;