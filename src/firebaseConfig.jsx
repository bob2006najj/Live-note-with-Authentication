
import { initializeApp } from "firebase/app";
import {getAuth, GithubAuthProvider}  from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyA7Nyf3Cqsk1uzFXJkUtQYTnWJAZ94WhQI",
  authDomain: "project-fire-pro.firebaseapp.com",
  projectId: "project-fire-pro",
  storageBucket: "project-fire-pro.firebasestorage.app",
  messagingSenderId: "978685104632",
  appId: "1:978685104632:web:d8da95f054ebe90eca860d",
  measurementId: "G-CWN9ZVLYW7"
};


const app = initializeApp(firebaseConfig);

 export const auth = getAuth(app);
export const database = getFirestore(app);
export const provider = new GithubAuthProvider();