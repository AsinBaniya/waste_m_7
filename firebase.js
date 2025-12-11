// Firebase initialization for Realtime Database
// Run `npm install firebase` in the project root before using this module.

import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getStorage } from "firebase/storage";
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyA2gLAKUy5P5_ArN_meJEHrcavmm7u9pys",
  authDomain: "wastemanagement-327cf.firebaseapp.com",
  databaseURL: "https://wastemanagement-327cf-default-rtdb.firebaseio.com",
  projectId: "wastemanagement-327cf",
  // Use standard Firebase Storage bucket domain to avoid upload errors.
  storageBucket: "wastemanagement-327cf.appspot.com",
  messagingSenderId: "166687956324",
  appId: "1:166687956324:web:63ce6b6690786b75a96e71",
  measurementId: "G-02E68ECN9W"
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);

// Initialize Realtime Database
const database = getDatabase(app);
// Initialize Cloud Storage
const storage = getStorage(app);
// Initialize Auth with AsyncStorage persistence for React Native
let auth;
try {
  auth = initializeAuth(app, { persistence: getReactNativePersistence(AsyncStorage) });
} catch (e) {
  // fallback to getAuth if initializeAuth not available
  // eslint-disable-next-line global-require
  const { getAuth } = require('firebase/auth');
  auth = getAuth(app);
}

export { app, database, storage, auth };
