import React, { useState } from "react";
import { View, StyleSheet, SafeAreaView } from "react-native";

// 👉 IMPORT ALL SCREENS
import Welcome from "./screens/Welcome";
import AuthScreen from "./screens/AuthScreen";
import LoginScreen from "./screens/LoginScreen";
import PasswordScreen from "./screens/PasswordScreen";
import HomeScreen from "./screens/HomeScreen";
import ProfilePage from "./screens/ProfilePage";

// 👉 IMPORT BOTTOM TAB
import BottomTab from "./screens/BottomTab";

export default function App() {
  const [route, setRoute] = useState("welcome");

  const renderScreen = () => {
    switch (route) {
      case "welcome":
        return <Welcome onGetStarted={() => setRoute("auth")} />;

      case "auth":
        return (
          <AuthScreen
            onDone={() => setRoute("login")}
            onCancel={() => setRoute("welcome")}
          />
        );

      case "login":
        return <LoginScreen onNext={() => setRoute("password")} />;

      case "password":
        return <PasswordScreen onNext={() => setRoute("home")} />;

      case "home":
        return <HomeScreen />;

      case "profile":
        return <ProfilePage />;

      default:
        return <Welcome onGetStarted={() => setRoute("auth")} />;
    }
  };

  return (
    <SafeAreaView style={styles.appContainer}>
      <View style={{ flex: 1 }}>
        {renderScreen()}
      </View>

      {/* ✅ BottomTab only for main screens */}
      {(route === "home" || route === "profile") && (
        <BottomTab
          activeRoute={route}   // 🔥 THIS IS IMPORTANT
          onChange={setRoute}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
});
