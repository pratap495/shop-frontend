import React, { useState } from "react";
import { View, StyleSheet, SafeAreaView } from "react-native";

// 👉 IMPORT ALL SCREENS
import Welcome from "./screens/Welcome";
import AuthScreen from "./screens/AuthScreen";
import LoginScreen from "./screens/LoginScreen";
import PasswordScreen from "./screens/PasswordScreen";
import HomeScreen from "./screens/HomeScreen";
import ProfilePage from "./screens/ProfilePage";

import CartScreen from "./screens/CartScreen";
import WishListScreen from "./screens/WishListScreen";
import SetupNewPassword from "./screens/SetupNewPassword";
import OtpVerification from "./screens/OtpVerification";
import PasswordRecovery from "./screens/PasswordRecovery";

// 👉 IMPORT BOTTOM TAB
import BottomTab from "./screens/BottomTab";

export default function App() {
  const [route, setRoute] = useState("welcome");
  const [loginEmail, setLoginEmail] = useState("");
  const [recoveryEmail, setRecoveryEmail] = useState("");
  const [recoveryOtp, setRecoveryOtp] = useState("");

  const renderScreen = () => {
    switch (route) {
      case "welcome":
        return <Welcome onGetStarted={() => setRoute("auth")} onLogin={() => setRoute("login")} />;

      case "auth":
        return (
          <AuthScreen
            onDone={() => setRoute("login")}
            onCancel={() => setRoute("welcome")}
          />
        );

      case "login":
        return (
          <LoginScreen
            onNext={(email) => {
              setLoginEmail(email);
              setRoute("password");
            }}
            onCancel={() => setRoute("welcome")}
          />
        );

      case "password":
        return (
          <PasswordScreen 
            email={loginEmail} 
            onNext={() => setRoute("home")} 
            onForgotPassword={() => setRoute("forgot_password")}
          />
        );

      case "home":
        return <HomeScreen />;

      case "profile":
        return <ProfilePage onLogout={() => setRoute("login")} />;

      case "cart":
        return <CartScreen />;

      case "wishlist":
        return <WishListScreen />;

      case "forgot_password":
        return <PasswordRecovery onNext={() => setRoute("login")} onBack={() => setRoute("login")} />;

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
      {["home", "profile", "cart", "wishlist"].includes(route) && (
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
