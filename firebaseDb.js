// Realtime Database helper functions
// Usage: import { writeReport, getReportsOnce, subscribeReports } from './firebaseDb'

import { ref, push, set, onValue, get } from 'firebase/database';
import { database } from './firebase';

const reportsRef = ref(database, 'reports');

// Write a new report under /reports (returns the new key)
async function writeReport(data) {
  const newRef = push(reportsRef);
  const payload = {
    ...data,
    createdAt: Date.now(),
  };
  await set(newRef, payload);
  return newRef.key;
}

// Get all reports once (returns an object or null)
async function getReportsOnce() {
  const snap = await get(reportsRef);
  return snap.exists() ? snap.val() : null;
}

// Subscribe to reports; callback receives the current value (object or null).
// Returns the unsubscribe function returned by onValue.
function subscribeReports(callback) {
  return onValue(reportsRef, (snapshot) => {
    callback(snapshot.exists() ? snapshot.val() : null);
  });
}

export { writeReport, getReportsOnce, subscribeReports };
