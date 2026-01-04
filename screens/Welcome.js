import React from "react";
import { View, Text, StyleSheet, Pressable, Image } from "react-native";

export default function WelcomeScreen({ onGetStarted, onLogin }) {
  return (
    <View style={styles.container}>
      {/* Logo */}
      <View style={styles.logoWrapper}>
        <View style={styles.logoCircle}>
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/512/3081/3081559.png",
            }}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
      </View>

      {/* Title */}
      <Text style={styles.title}>Shopi</Text>

      {/* Subtitle */}
      <Text style={styles.subtitle}>
        Beautiful eCommerce UI Kit{"\n"}
        for your online store
      </Text>

      {/* Primary Button */}
      <Pressable
        style={styles.primaryButton}
        onPress={onGetStarted}
      >
        <Text style={styles.primaryButtonText}>
          Let’s get started
        </Text>
      </Pressable>

      {/* Secondary Action */}
      <Pressable
        style={styles.secondaryAction}
        onPress={onLogin}
      >
        <Text style={styles.secondaryText}>
          I already have an account
        </Text>

        <View style={styles.arrowButton}>
          <Text style={styles.arrowText}>→</Text>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },

  logoWrapper: {
    marginBottom: 20,
  },

  logoCircle: {
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },

  logo: {
    width: 64,
    height: 64,
  },

  title: {
    fontSize: 44,
    fontWeight: "700",
    color: "#000000",
    marginBottom: 12,
  },

  subtitle: {
    fontSize: 18,
    color: "#585a60ff",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 56,
  },

  primaryButton: {
    width: 335,
    height: 61,
    backgroundColor: "#004CFF",
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
    marginTop: 60,
  },

  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
  },

  secondaryAction: {
    flexDirection: "row",
    alignItems: "center",
  },

  secondaryText: {
    color: "#6B7280",
    fontSize: 14,
    marginRight: 10,
  },

  arrowButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#0A5BFF",
    alignItems: "center",
    justifyContent: "center",
  },

  arrowText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
  },
});
