import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyBGPx_FhZhtkN3UWf1fy7ZWue6K_K4BtAY',
  authDomain: 'blog-app-24d89.firebaseapp.com',
  projectId: 'blog-app-24d89',
  storageBucket: 'blog-app-24d89.firebasestorage.app',
  messagingSenderId: '62206889236',
  appId: '1:62206889236:web:1c49104c3ea9454d3c0601',
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
