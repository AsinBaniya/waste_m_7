import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";
import { auth } from "./firebaseAuth";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";

export default function AuthScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAuth = async (mode) => {
    if (!email || !password) return Alert.alert("Missing info", "Email and password are required");
    setLoading(true);
    try {
      if (mode === "login") {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      } else {
        await createUserWithEmailAndPassword(auth, email.trim(), password);
      }
    } catch (err) {
      Alert.alert("Authentication failed", err.message || String(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Welcome back</Text>
        <Text style={styles.subtitle}>Login or create an account to continue.</Text>

        <TextInput
          placeholder="Email"
          keyboardType="email-address"
          autoCapitalize="none"
          onChangeText={setEmail}
          style={styles.input}
          placeholderTextColor="#7a7a7a"
        />
        <TextInput
          placeholder="Password"
          secureTextEntry
          onChangeText={setPassword}
          style={styles.input}
          placeholderTextColor="#7a7a7a"
        />
        {loading ? (
          <ActivityIndicator color="#1e9e5a" style={{ marginVertical: 16 }} />
        ) : (
          <>
            <TouchableOpacity style={styles.primaryBtn} onPress={() => handleAuth("login")}>
              <Text style={styles.primaryText}>Login</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.primaryBtn, styles.secondaryBtn]} onPress={() => handleAuth("signup")}>
              <Text style={styles.secondaryText}>Create account</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f2f5f3", justifyContent: "center", padding: 16 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "#e5e7e5",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  title: { fontSize: 24, fontWeight: "800", color: "#0f5132" },
  subtitle: { color: "#4f4f4f", marginTop: 6, marginBottom: 14 },
  input: {
    borderWidth: 1,
    borderColor: "#d7dad7",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginBottom: 12,
    backgroundColor: "#fdfdfd",
  },
  primaryBtn: {
    backgroundColor: "#1e9e5a",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 4,
  },
  primaryText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  secondaryBtn: { backgroundColor: "#eaf5ee", borderWidth: 1, borderColor: "#cce8d6", marginTop: 10 },
  secondaryText: { color: "#1e9e5a", fontWeight: "700", fontSize: 16 },
});
