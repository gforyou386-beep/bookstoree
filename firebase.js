import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCa_sg7Yywbk6leR3kEb4w2dwf0wMCOwdw",
  authDomain: "bookstore-8dfbb.firebaseapp.com",
  projectId: "bookstore-8dfbb",
  storageBucket: "bookstore-8dfbb.firebasestorage.app",
  messagingSenderId: "815219115922",
  appId: "1:815219115922:web:ab24c992ef8e9587e1e34b"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);