import React, { useState } from "react";
import { SafeAreaView, View, Text, Button, TextInput, StyleSheet, Alert, ActivityIndicator } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { database } from "./firebase";
import { ref as dbRef, push } from "firebase/database";
import { auth } from "./firebaseAuth";

export default function ScheduleScreen() {
  const [date, setDate] = useState(new Date());
  const [show, setShow] = useState(false);
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);

  const submitSchedule = async () => {
    const user = auth.currentUser;
    if (!user) return Alert.alert("Not signed in", "Please log in again.");
    setLoading(true);
    try {
      await push(dbRef(database, "schedules"), {
        userId: user.uid,
        userEmail: user.email,
        date: date.toISOString(),
        notes: notes.trim(),
        createdAt: Date.now(),
      });
      Alert.alert("Scheduled", "Pickup scheduled successfully.");
      setNotes("");
    } catch (err) {
      Alert.alert("Error", err.message || String(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.container}>
        <Text style={styles.title}>Schedule Pickup</Text>
        <Text style={styles.subtitle}>
          Pick a date and time, add notes or address, and we’ll handle the rest.
        </Text>

        <View style={styles.card}>
          <Button title="Pick a Date/Time" onPress={() => setShow(true)} color="#1e9e5a" />

          {show && (
            <DateTimePicker
              value={date}
              mode="datetime"
              onChange={(event, selectedDate) => {
                setShow(false);
                if (selectedDate) setDate(selectedDate);
              }}
            />
          )}

          <Text style={styles.selected}>Selected: {date.toLocaleString()}</Text>

          <TextInput
            placeholder="Notes or address"
            value={notes}
            onChangeText={setNotes}
            style={styles.input}
            placeholderTextColor="#7a7a7a"
          />

          <View style={{ marginTop: 10 }} />
          {loading ? (
            <ActivityIndicator color="#1e9e5a" />
          ) : (
            <Button title="Save Schedule" onPress={submitSchedule} color="#0f5132" />
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f2f5f3" },
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, marginBottom: 4, fontWeight: "800", color: "#0f5132" },
  subtitle: { color: "#4f4f4f", marginBottom: 14, lineHeight: 20 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#e4e6e4",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  selected: { marginTop: 12, fontWeight: "600", color: "#0f5132" },
  input: {
    borderWidth: 1,
    borderColor: "#d7dad7",
    borderRadius: 10,
    padding: 12,
    marginTop: 12,
    backgroundColor: "#fdfdfd",
  },
});
