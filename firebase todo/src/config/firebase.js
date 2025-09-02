// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAx6fsFAvHTCe6b2Nk9CSuCMIFoHSv6K6g",
  authDomain: "fir-todo-ee469.firebaseapp.com",
  projectId: "fir-todo-ee469",
  storageBucket: "fir-todo-ee469.firebasestorage.app",
  messagingSenderId: "838444686827",
  appId: "1:838444686827:web:173f03f79519452f724dae",
  measurementId: "G-YZT6TTLPTT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export { db };