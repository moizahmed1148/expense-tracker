import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDBHYV51_h24KBL8JKXLcwk5cCOYWLHvTA",
  authDomain: "expense-tracker-893fa.firebaseapp.com",
  projectId: "expense-tracker-893fa",
  storageBucket: "expense-tracker-893fa.firebasestorage.app",
  messagingSenderId: "837974285600",
  appId: "1:837974285600:web:29a1352c92396f80b28b45",
  measurementId: "G-4LSDEFJCJ0"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const analytics = getAnalytics(app);

export {db }