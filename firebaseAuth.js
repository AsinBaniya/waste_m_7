import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./firebase";

// Subscribe to auth state changes
export const onAuthChange = (callback) => onAuthStateChanged(auth, callback);

// Sign out helper for screens
export const logout = () => signOut(auth);

export { auth };
