// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBw75pC3snaeJOq_t5hqpgziihSgx_pzQE",
  authDomain: "movie-app-5979d.firebaseapp.com",
  projectId: "movie-app-5979d",
  storageBucket: "movie-app-5979d.firebasestorage.app",
  messagingSenderId: "1043219422417",
  appId: "1:1043219422417:web:60d71edc7985ef6791b9f0",
  measurementId: "G-RVRMP57CSH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);