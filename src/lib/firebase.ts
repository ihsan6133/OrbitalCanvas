import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// Your web app's Firebase configuration
// Replace with your actual Firebase project config
const firebaseConfig = {
  apiKey: "AIzaSyCZT3cziulExBBvhZGtm_bfyDwCpCVKYeo",
  authDomain: "orbitalcanvas.firebaseapp.com",
  projectId: "orbitalcanvas",
  storageBucket: "orbitalcanvas.firebasestorage.app",
  messagingSenderId: "413155504144",
  appId: "1:413155504144:web:f5893bc38d1ff1f6645a95",
  measurementId: "G-1HHL0WBQTV"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const db = getFirestore(app);
export const auth = getAuth(app);

export default app;