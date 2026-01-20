import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAPbksetlBJ4wy5GSXfuIyMiOFX8DCb3IQ",
  authDomain: "simplelogin-16675.firebaseapp.com",
  projectId: "simplelogin-16675",
  storageBucket: "simplelogin-16675.firebasestorage.app",
  messagingSenderId: "740910400502",
  appId: "1:740910400502:web:ffcab2e0a2f78c738fbdd7",
  measurementId: "G-JTF5SQTYWF"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();

