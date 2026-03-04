// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD0xHfzOfIduMLD9NTJoix1PsDpY9EL98Q",
  authDomain: "goal-getter-e1f93.firebaseapp.com",
  projectId: "goal-getter-e1f93",
  storageBucket: "goal-getter-e1f93.firebasestorage.app",
  messagingSenderId: "250088935261",
  appId: "1:250088935261:web:b197a35b577deb084f62b4",
  measurementId: "G-5CJM6VY4LN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);