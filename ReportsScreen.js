import React, { useEffect, useState } from "react";
import { SafeAreaView, View, Text, FlatList, StyleSheet, ActivityIndicator } from "react-native";
import { subscribeReports } from "./firebaseDb";

export default function ReportsScreen() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = subscribeReports((data) => {
      const list =
        data && typeof data === "object"
          ? Object.entries(data)
              .map(([id, value]) => ({ id, ...value }))
              .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
          : [];
      setReports(list);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{item.title || "Untitled"}</Text>
      <Text style={styles.cardMeta}>
        {item.userEmail || "Unknown user"} • {item.location || "No location"}
      </Text>
      <Text style={styles.cardDesc}>{item.description}</Text>
      {item.createdAt ? (
        <Text style={styles.cardFooter}>
          {new Date(item.createdAt).toLocaleString()}
        </Text>
      ) : null}
    </View>
  );

  const Empty = () => (
    <View style={styles.empty}>
      <Text style={styles.emptyTitle}>No reports yet</Text>
      <Text style={styles.emptyText}>Submit your first report to see it listed here.</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Reports</Text>
      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#1e9e5a" />
        </View>
      ) : reports.length === 0 ? (
        <Empty />
      ) : (
        <FlatList
          data={reports}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
          ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f2f5f3" },
  title: { fontSize: 24, fontWeight: "800", marginBottom: 12, color: "#0f5132" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  card: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#e4e6e4",
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  cardTitle: { fontSize: 18, fontWeight: "700" },
  cardMeta: { color: "#555", marginTop: 4, marginBottom: 6 },
  cardDesc: { color: "#222" },
  cardFooter: { color: "#777", marginTop: 8, fontSize: 12 },
  empty: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 20,
    borderWidth: 1,
    borderColor: "#e4e6e4",
    alignItems: "center",
  },
  emptyTitle: { fontSize: 18, fontWeight: "700", color: "#0f5132", marginBottom: 6 },
  emptyText: { color: "#555", textAlign: "center", lineHeight: 20 },
});
