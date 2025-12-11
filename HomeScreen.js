import React from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const heroImage =
  "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80";

const PillButton = ({ label, onPress }) => (
  <TouchableOpacity style={styles.pillButton} onPress={onPress}>
    <Text style={styles.pillButtonText}>{label}</Text>
  </TouchableOpacity>
);

const QuickAction = ({ icon, label, onPress }) => (
  <TouchableOpacity style={styles.quickCard} onPress={onPress}>
    <Ionicons name={icon} size={28} color="#0f8a38" />
    <Text style={styles.quickLabel}>{label}</Text>
  </TouchableOpacity>
);

const StatCard = ({ icon, value, label }) => (
  <View style={styles.statCard}>
    <Ionicons name={icon} size={32} color="#0f8a38" />
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.navBar}>
          <Ionicons name="leaf" size={26} color="#0f8a38" />
          <Text style={styles.navTitle}>Kathmandu Clean</Text>
          <TouchableOpacity onPress={() => navigation?.openDrawer?.()}>
            <Ionicons name="menu" size={26} color="#1c1c1c" />
          </TouchableOpacity>
        </View>

        <View style={styles.hero}>
          <ImageBackground source={{ uri: heroImage }} style={styles.heroImage} imageStyle={{ borderRadius: 16 }}>
            <View style={styles.heroOverlay} />
            <View style={styles.heroContent}>
              <Text style={styles.heroTitle}>Make Kathmandu Cleaner!</Text>
              <PillButton label="Report Waste" onPress={() => navigation.navigate("Report")} />
            </View>
          </ImageBackground>
        </View>

        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickRow}>
          <QuickAction icon="camera-outline" label="Report Waste" onPress={() => navigation.navigate("Report")} />
          <QuickAction icon="calendar-outline" label="Schedule Pickup" onPress={() => navigation.navigate("Schedule")} />
          <QuickAction icon="information-circle-outline" label="Tips & Awareness" onPress={() => navigation.navigate("Reports")} />
        </View>

        <View style={styles.statsRow}>
          <StatCard icon="trash-outline" value="150 kg" label="Waste collected this month" />
          <StatCard icon="people-outline" value="350" label="Users reporting" />
        </View>

        <Text style={styles.sectionTitle}>Waste Management Tips</Text>
        <View style={styles.tipCard}>
          <Ionicons name="trash-bin-outline" size={32} color="#0f8a38" />
          <Text style={styles.tipText}>Separate your waste into recyclable and non-recyclable.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f6f7f8" },
  container: { padding: 16, paddingBottom: 28 },
  navBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  navTitle: { fontSize: 18, fontWeight: "700", color: "#0f8a38" },
  hero: { marginBottom: 18 },
  heroImage: { height: 200, borderRadius: 16, overflow: "hidden" },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.25)",
    borderRadius: 16,
  },
  heroContent: { position: "absolute", bottom: 18, left: 18, right: 18 },
  heroTitle: { color: "#fff", fontSize: 26, fontWeight: "900", marginBottom: 10 },
  pillButton: {
    backgroundColor: "#0f8a38",
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 12,
    alignSelf: "flex-start",
  },
  pillButtonText: { color: "#fff", fontWeight: "800", fontSize: 16 },
  sectionTitle: { fontSize: 20, fontWeight: "800", color: "#1c1c1c", marginBottom: 12 },
  quickRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 18 },
  quickCard: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 18,
    backgroundColor: "#fff",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    marginHorizontal: 4,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  quickLabel: { marginTop: 8, fontWeight: "600", color: "#1c1c1c" },
  statsRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 18 },
  statCard: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    paddingVertical: 16,
    alignItems: "center",
    marginHorizontal: 4,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  statValue: { fontSize: 22, fontWeight: "800", marginTop: 8, color: "#1c1c1c" },
  statLabel: { color: "#4f4f4f", textAlign: "center", marginTop: 4 },
  tipCard: {
    backgroundColor: "#dff3e5",
    borderRadius: 16,
    padding: 18,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#cbe8d7",
  },
  tipText: { marginTop: 10, textAlign: "center", color: "#1c1c1c", fontWeight: "600", lineHeight: 20 },
});
