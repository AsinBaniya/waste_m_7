import React, { useState, useEffect } from 'react';
import { SafeAreaView, View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { auth, logout } from './firebaseAuth';
import { ref as dbRef, set, onValue } from 'firebase/database';
import { database } from './firebase';
import { updateProfile } from 'firebase/auth';

export default function ProfileScreen() {
  const [displayName, setDisplayName] = useState('');
  const [loading, setLoading] = useState(true);
  const user = auth.currentUser;

  useEffect(() => {
    if (!user) return;
    const userRef = dbRef(database, `users/${user.uid}`);
    const unsub = onValue(userRef, (snap) => {
      const data = snap.val();
      if (data?.displayName) setDisplayName(data.displayName);
      setLoading(false);
    });
    // Seed from auth if DB empty
    if (user.displayName) setDisplayName(user.displayName);
    return unsub;
  }, [user]);

  const handleSave = async () => {
    if (!user) return Alert.alert('Error', 'No user');
    try {
      setLoading(true);
      await updateProfile(user, { displayName: displayName || undefined });
      // Save profile to Realtime DB under /users/$uid
      await set(dbRef(database, `users/${user.uid}`), { displayName, email: user.email });
      Alert.alert('Saved');
    } catch (err) {
      Alert.alert('Error', err.message || String(err));
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (err) {
      Alert.alert('Error', err.message || String(err));
    }
  };

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.container}>
        <Text style={styles.title}>Profile</Text>
        <Text style={styles.subtitle}>Manage your account details.</Text>
        <View style={styles.card}>
          <Text style={styles.label}>Email</Text>
          <Text style={styles.value}>{user?.email}</Text>
          {loading ? <ActivityIndicator color="#1e9e5a" style={{ marginVertical: 10 }} /> : null}
          <Text style={styles.label}>Display name</Text>
          <TextInput
            style={styles.input}
            placeholder="Display name"
            value={displayName}
            onChangeText={setDisplayName}
            placeholderTextColor="#7a7a7a"
          />
          <TouchableOpacity style={styles.submit} onPress={handleSave}>
            <Text style={{ color: '#fff', fontWeight: '700' }}>Save Profile</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.submit, styles.logout]} onPress={handleLogout}>
            <Text style={{ color: '#fff', fontWeight: '700' }}>Logout</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f2f5f3' },
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: '800', marginBottom: 4, color: '#0f5132' },
  subtitle: { color: '#4f4f4f', marginBottom: 14 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e4e6e4',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  label: { color: '#555', fontWeight: '600', marginTop: 8 },
  value: { color: '#222', marginBottom: 8 },
  input: {
    backgroundColor: '#fdfdfd',
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#d7dad7',
  },
  submit: { backgroundColor: '#1e9e5a', padding: 12, borderRadius: 10, marginTop: 12, alignItems: 'center' },
  logout: { backgroundColor: '#555', marginTop: 10 },
});
