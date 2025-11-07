import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAkoeR3JGKYpN7sPH9HHsD6ft5GNt6qVHo",
  authDomain: "shpetim-panduri.firebaseapp.com",
  projectId: "shpetim-panduri",
  storageBucket: "shpetim-panduri.appspot.com",
  messagingSenderId: "277916001225",
  appId: "1:277916001225:web:59fa96d1f61e9103ffbe18",
  measurementId: "G-VZPSCVFZRT"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApps()[0];    //(avoids "already exists" error)

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export default app;