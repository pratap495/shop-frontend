import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  Pressable,
  SafeAreaView,
  Dimensions,
  Alert,
  ActivityIndicator,
} from "react-native";
import { BASE_URL } from "../services/apiService";

/* IMPORT YOUR IMAGES */
const avatarImg = require("../assets/image.png");
const bubbleImg = require("../assets/bubble 0111.png");
const bubbleImg2 = require("../assets/bubble 0222.png");

/* ---------------- RESPONSIVE SETUP ---------------- */
const BASE_SIZE = 375;
const { width, height } = Dimensions.get("window");
const SCREEN_BASE = Math.min(width, height);
const scale = (size) => (SCREEN_BASE / BASE_SIZE) * size;
const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

export default function SetupNewPassword({ onNext, email, otp, onBack }) {
  const [enteredOtp, setEnteredOtp] = useState(otp || "");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSavePassword = async () => {
    if (!enteredOtp || !password || !confirmPassword) {
      Alert.alert("Error", "Please fill in all fields.");
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${BASE_URL}/auth/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email,
          otp: enteredOtp,
          new_password: password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        Alert.alert("Success", "Password has been reset successfully.", [
          { text: "OK", onPress: onNext },
        ]);
      } else {
        // If OTP is invalid, allow user to go back
        Alert.alert("Verification Failed", data.detail || data.message || "Invalid OTP or Password.", [
          { text: "Try Again" },
          { text: "Go Back to OTP", onPress: onBack, style: "cancel" }
        ]);
      }
    } catch (error) {
      console.error("Reset Password Error:", error);
      Alert.alert("Error", "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* 🔵 TOP RIGHT BUBBLES */}
      <Image source={bubbleImg} style={styles.topRightBubble} />
      <Image source={bubbleImg2} style={styles.topRightBubbleTwo} />

      <View style={styles.container}>
        {/* Avatar */}
        <View style={styles.avatarWrapper}>
          <Image source={avatarImg} style={styles.avatar} />
        </View>

        <Text style={styles.title}>Setup New Password</Text>

        <Text style={styles.subtitle}>
          Please, setup a new password for{"\n"}your account
        </Text>

        <TextInput
          placeholder="Enter OTP"
          placeholderTextColor="#CCC"
          value={enteredOtp}
          onChangeText={setEnteredOtp}
          style={styles.input}
          keyboardType="number-pad"
        />

        <TextInput
          placeholder="New Password"
          placeholderTextColor="#CCC"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          style={styles.input}
        />

        <TextInput
          placeholder="Repeat Password"
          placeholderTextColor="#CCC"
          secureTextEntry
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          style={styles.input}
        />
      </View>

      {/* Bottom Actions */}
      <View style={styles.bottom}>
        <Pressable style={styles.saveButton} onPress={handleSavePassword} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.saveText}>Save</Text>
          )}
        </Pressable>

        <Pressable onPress={onBack}>
          <Text style={styles.cancel}>Cancel</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  /* 🔵 Bubble 1 */
  topRightBubble: {
    position: "absolute",
    top: clamp(scale(-60), -70, -50),
    right: 0,
    width: clamp(scale(220), 210, 250),
    height: clamp(scale(220), 210, 250),
    resizeMode: "contain",
    zIndex: -1,
  },

  /* 🔵 Bubble 2 */
  topRightBubbleTwo: {
    position: "absolute",
    top: clamp(scale(-60), -70, -50),
    right: 0,
    width: clamp(scale(300), 260, 290),
    height: clamp(scale(300), 260, 290),
    resizeMode: "contain",
    zIndex: -2,
  },

  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 28,
  },

  avatarWrapper: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    marginTop: clamp(scale(-90), -100, -70),

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },

  avatar: {
    width: 80,
    height: 80,
    resizeMode: "contain",
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#222",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 28,
  },

  input: {
    width: "100%",
    height: 52,
    borderRadius: 14,
    backgroundColor: "#F5F5F5",
    paddingHorizontal: 16,
    fontSize: 14,
    color: "#000",
    marginBottom: 14,
  },

  bottom: {
    paddingHorizontal: 24,
    paddingBottom: 28,
  },

  saveButton: {
    height: 56,
    backgroundColor: "#2458FF",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 18,
  },

  saveText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "600",
  },

  cancel: {
    textAlign: "center",
    fontSize: 14,
    color: "#999",
  },
});
