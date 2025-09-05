import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC_GSAwOsgSdj96gJ9ppgb4hkpxjXjGfl8",
  authDomain: "my-app-b53fd.firebaseapp.com",
  projectId: "my-app-b53fd",
  storageBucket: "my-app-b53fd.appspot.com",
  messagingSenderId: "1040564412696",
  appId: "1:1040564412696:web:33d07dd91a1227a6d9be6d",
  measurementId: "G-QVV1BQDV50"
};

// Prevent re-initialization during hot reload
const app = !getApps().length ? initializeApp(firebaseConfig) : getApps()[0];

export const auth = getAuth(app);
