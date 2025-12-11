import React, { useEffect, useState } from "react";
import { View, ActivityIndicator } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { NavigationContainer } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";

import { onAuthChange } from "./firebaseAuth";
import AuthScreen from "./AuthScreen";
import HomeScreen from "./HomeScreen";
import ReportsScreen from "./ReportsScreen";
import ReportForm from "./ReportForm";
import ScheduleScreen from "./ScheduleScreen";
import ProfileScreen from "./ProfileScreen";

const Drawer = createDrawerNavigator();

export default function App() {
  const [initializing, setInitializing] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsub = onAuthChange((currentUser) => {
      setUser(currentUser);
      setInitializing(false);
    });
    return unsub;
  }, []);

  if (initializing) {
    return (
      <SafeAreaProvider>
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <ActivityIndicator size="large" color="green" />
        </View>
      </SafeAreaProvider>
    );
  }

  if (!user) return <AuthScreen />;

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Drawer.Navigator initialRouteName="Home">
          <Drawer.Screen
            name="Home"
            component={HomeScreen}
            options={{ headerShown: false }}
          />
          <Drawer.Screen name="Reports" component={ReportsScreen} />
          <Drawer.Screen
            name="Report"
            component={ReportForm}
            options={{ title: "New Report" }}
          />
          <Drawer.Screen name="Schedule" component={ScheduleScreen} />
          <Drawer.Screen name="Profile" component={ProfileScreen} />
        </Drawer.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
