// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from 'firebase/firestore'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC8bGSOiHM81cccvQBFtIsiHwxiwMniaOQ",
  authDomain: "shopopedia-ba6bc.firebaseapp.com",
  projectId: "shopopedia-ba6bc",
  storageBucket: "shopopedia-ba6bc.firebasestorage.app",
  messagingSenderId: "569601224425",
  appId: "1:569601224425:web:9ec79b58de2e0df8728a78"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app)

export { app as firebaseApp,db }