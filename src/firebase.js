import { initializeApp } from 'firebase/app';
import { initializeAuth, indexedDBLocalPersistence, browserLocalPersistence, browserPopupRedirectResolver } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyA8rr1TEUUZ9b_PqR475mszkoC0aMoHeTE",
  authDomain: "learnleaf-organizer.firebaseapp.com",
  projectId: "learnleaf-organizer",
  storageBucket: "learnleaf-organizer.appspot.com",
  messagingSenderId: "998389863314",
  appId: "1:998389863314:web:3da40aae1598c7904c674b",
  measurementId: "G-8XX0HRFBCX"
};

const app = initializeApp(firebaseConfig);

// Saved sign-in: IndexedDB first, localStorage if IndexedDB won't open. Firebase
// picks the first that works and finds a sign-in saved in either, so the person
// stays signed in, inside Hive's frame as much as in a tab of its own.
//
// This used to be getAuth() and then setPersistence() after a home-made
// IndexedDB test. When that test failed for a moment (it can on a phone's cold
// start) setPersistence moved the sign-in, or dropped it to memory only, and
// the next open showed the login page until Hive signed in again.
export const auth = initializeAuth(app, {
  persistence: [indexedDBLocalPersistence, browserLocalPersistence],
  popupRedirectResolver: browserPopupRedirectResolver, // "Continue with Google"
});
export const firestore = getFirestore(app);

/** Resolves once the saved sign-in (if any) has loaded. Await before signing in. */
export const authReady = auth.authStateReady();
