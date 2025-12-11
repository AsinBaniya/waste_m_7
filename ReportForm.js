import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  Linking,
} from "react-native";
import * as Location from "expo-location";
import { writeReport } from "./firebaseDb";
import { auth } from "./firebaseAuth";

export default function ReportForm({ navigation }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [coords, setCoords] = useState(null);
  const [loading, setLoading] = useState(false);
  const [locating, setLocating] = useState(false);

  const formatAddress = (place, latitude, longitude) => {
    if (place?.city || place?.region || place?.country) {
      const pieces = [place.name, place.city, place.region, place.country].filter(Boolean);
      return pieces.join(", ");
    }
    return `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`;
  };

  const handleUseLocation = async () => {
    try {
      setLocating(true);
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setLocating(false);
        return Alert.alert("Permission needed", "Location permission is required to pick your position.");
      }
      const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      const { latitude, longitude } = pos.coords;
      const geo = await Location.reverseGeocodeAsync({ latitude, longitude });
      const readable = formatAddress(geo?.[0] || {}, latitude, longitude);
      setCoords({ latitude, longitude });
      setLocation(readable);
    } catch (err) {
      Alert.alert("Location error", err.message || String(err));
    } finally {
      setLocating(false);
    }
  };

  const handleOpenMap = () => {
    if (!coords) return;
    const { latitude, longitude } = coords;
    const url = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
    Linking.openURL(url).catch(() => Alert.alert("Error", "Could not open maps."));
  };

  const handleSubmit = async () => {
    if (!title || !description) return Alert.alert("Missing info", "Title and description are required");
    const user = auth.currentUser;
    if (!user) return Alert.alert("Not signed in", "Please log in again");

    setLoading(true);
    try {
      await writeReport({
        title: title.trim(),
        description: description.trim(),
        location: location.trim(),
        userId: user.uid,
        userEmail: user.email,
      });
      Alert.alert("Success", "Report submitted");
      setTitle("");
      setDescription("");
      setLocation("");
      navigation?.navigate("Reports");
    } catch (err) {
      Alert.alert("Error", err.message || String(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f2f5f3" }}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Create New Report</Text>
        <Text style={styles.subtitle}>
          Describe the issue clearly. Add a location to help crews resolve it faster.
        </Text>
        <View style={styles.card}>
          <TextInput
            style={styles.input}
            placeholder="Title"
            value={title}
            onChangeText={setTitle}
            placeholderTextColor="#7a7a7a"
          />
          <TextInput
            style={[styles.input, styles.textarea]}
            placeholder="Description"
            value={description}
            multiline
            onChangeText={setDescription}
            placeholderTextColor="#7a7a7a"
          />
          <View style={styles.locationRow}>
            <TextInput
              style={[styles.input, { flex: 1, marginBottom: 0 }]}
              placeholder="Location (optional)"
              value={location}
              onChangeText={(text) => {
                setLocation(text);
                setCoords(null);
              }}
              placeholderTextColor="#7a7a7a"
            />
            <TouchableOpacity style={styles.locateBtn} onPress={handleUseLocation} disabled={locating}>
              {locating ? (
                <ActivityIndicator size="small" color="#0f8a38" />
              ) : (
                <Text style={styles.locateText}>Use GPS</Text>
              )}
            </TouchableOpacity>
          </View>
          {coords ? (
            <TouchableOpacity style={styles.mapLink} onPress={handleOpenMap}>
              <Text style={styles.mapLinkText}>View on map</Text>
            </TouchableOpacity>
          ) : null}

          <TouchableOpacity style={styles.submit} onPress={handleSubmit} disabled={loading}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.submitText}>Submit Report</Text>}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 24 },
  title: { fontSize: 24, fontWeight: "800", marginBottom: 6, color: "#0f5132" },
  subtitle: { color: "#4f4f4f", marginBottom: 16, lineHeight: 20 },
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
  input: {
    backgroundColor: "#fdfdfd",
    borderColor: "#d7dad7",
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
  textarea: { height: 140, textAlignVertical: "top" },
  locationRow: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 12 },
  locateBtn: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: "#eaf5ee",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#cce8d6",
  },
  locateText: { color: "#0f8a38", fontWeight: "700" },
  mapLink: { marginBottom: 12 },
  mapLinkText: { color: "#0f8a38", fontWeight: "700" },
  submit: {
    backgroundColor: "#1e9e5a",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  submitText: { color: "#fff", fontWeight: "700" },
});
