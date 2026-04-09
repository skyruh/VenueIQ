import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig: any = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSy-placeholder",
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "venue-iq.firebaseapp.com",
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "venue-iq",
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "venue-iq.appspot.com",
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "000000000000",
    appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:000000000000:web:placeholder"
};

if (import.meta.env.VITE_FIREBASE_DATABASE_URL) {
    firebaseConfig.databaseURL = import.meta.env.VITE_FIREBASE_DATABASE_URL;
}

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);
export const firestore = getFirestore(app);
export default app;
