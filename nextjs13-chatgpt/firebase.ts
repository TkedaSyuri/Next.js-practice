import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";



const firebaseConfig = {
  apiKey: "AIzaSyAcKsEtTZTMgTj5zo7tL9bakmEFhJDZxoo",
  authDomain: "chatgpt-application-d5b50.firebaseapp.com",
  projectId: "chatgpt-application-d5b50",
  storageBucket: "chatgpt-application-d5b50.appspot.com",
  messagingSenderId: "342084556689",
  appId: "1:342084556689:web:05410333e998b5aefd6c30"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)
export const auth = getAuth(app)