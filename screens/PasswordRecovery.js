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
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { BASE_URL } from "../services/apiService";

/* IMAGES */
const bubbleImg = require("../assets/bubble 0111.png");
const bubbleImg2 = require("../assets/bubble 0222.png");
const image = require("../assets/image.png");

/* ---------------- RESPONSIVE SETUP ---------------- */

// Base design width (iPhone 11 / Figma)
const BASE_SIZE = 375;

// Screen dimensions
const { width, height } = Dimensions.get("window");

// Use shortest side for consistent UI
const SCREEN_BASE = Math.min(width, height);

// Scale function
const scale = (size) => (SCREEN_BASE / BASE_SIZE) * size;

// Clamp function
const clamp = (value, min, max) =>
  Math.min(Math.max(value, min), max);

export default function PasswordRecovery({ onNext, onBack }) {
  const [step, setStep] = useState(1); // 1: Email, 2: Reset Details
  const [emailSelected, setEmailSelected] = useState(false);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSendOtp = async () => {
    if (!emailSelected) {
      Alert.alert("Select Option", "Please select a recovery option.");
      return;
    }
    if (!email.trim()) {
      Alert.alert("Input Required", "Please enter your email address.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${BASE_URL}/auth/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }), // Matches {"email": "test1@example.com"}
      });

      const data = await response.json();

      if (response.ok) {
        Alert.alert("Success", "OTP has been sent to your email.");
        setStep(2); // Move to next step
      } else {
        Alert.alert("Error", data.detail || data.message || "Email not found.");
      }
    } catch (error) {
      console.error("Forgot Password Error:", error);
      Alert.alert("Error", "Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async () => {
    if (!otp || !password || !confirmPassword) {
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
          email: email.trim(),
          otp: otp,
          new_password: password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        Alert.alert("Success", "Password has been reset successfully.", [
          { text: "Login", onPress: onNext },
        ]);
      } else {
        Alert.alert("Error", data.detail || data.message || "Failed to reset password.");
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
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
      {/* 🔵 TOP RIGHT BUBBLES */}
      <Image source={bubbleImg} style={styles.topRightBubble} />
      <Image source={bubbleImg2} style={styles.topRightBubbleTwo} />

      <View style={styles.container}>
        {/* Avatar */}
        <View style={styles.avatarWrapper}>
          <Image source={image} style={styles.avatar} />
        </View>

        {step === 1 ? (
          <>
            {/* Title */}
            <Text style={styles.title}>Password Recovery</Text>
            <Text style={styles.subtitle}>
              How you would like to restore your password?
            </Text>

            {/* Email Option */}
            <Pressable
              style={[
                styles.optionBox,
                emailSelected && styles.optionBoxActive,
              ]}
              onPress={() => setEmailSelected(true)}
            >
              <Text
                style={[
                  styles.optionText,
                  emailSelected && styles.optionTextActive,
                ]}
              >
                Email
              </Text>

              <View
                style={[
                  styles.radio,
                  emailSelected && styles.radioActive,
                ]}
              />
            </Pressable>

            {/* Email Input */}
            {emailSelected && (
              <TextInput
                placeholder="Enter your email address"
                placeholderTextColor="#999"
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
              />
            )}
          </>
        ) : (
          <>
            <Text style={styles.title}>Reset Password</Text>
            <Text style={styles.subtitle}>
              Enter the OTP sent to {email} and your new password.
            </Text>

            <TextInput
              placeholder="Enter OTP"
              placeholderTextColor="#999"
              style={styles.input}
              value={otp}
              onChangeText={setOtp}
              keyboardType="number-pad"
            />
            <TextInput
              placeholder="New Password"
              placeholderTextColor="#999"
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
            <TextInput
              placeholder="Confirm Password"
              placeholderTextColor="#999"
              style={styles.input}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
            />
          </>
        )}
      </View>

      {/* Bottom Buttons */}
      <View style={styles.bottom}>
        <Pressable 
          style={styles.nextButton} 
          onPress={step === 1 ? handleSendOtp : handleResetPassword} 
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.nextText}>{step === 1 ? "Next" : "Save"}</Text>
          )}
        </Pressable>

        <Pressable onPress={step === 1 ? onBack : () => setStep(1)}>
          <Text style={styles.cancel}>Cancel</Text>
        </Pressable>
      </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  container: {
    flex: 1,
    paddingHorizontal: 28,
    justifyContent: "center",
    alignItems: "center",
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

  avatarWrapper: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,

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
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginBottom: 36,
    paddingHorizontal: 20,
  },

  optionBox: {
    width: 200,
    backgroundColor: "#F5F7FF",
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  optionBoxActive: {
    backgroundColor: "#E8EDFF",
  },

  optionText: {
    fontSize: 15,
    color: "#777",
    fontWeight: "500",
  },

  optionTextActive: {
    color: "#2458FF",
    fontWeight: "600",
  },

  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#D0D6FF",
  },

  radioActive: {
    borderColor: "#2458FF",
    backgroundColor: "#2458FF",
  },

  input: {
    width: 300,
    marginTop: 16,
    height: 52,
    borderRadius: 14,
    backgroundColor: "#F5F5F5",
    paddingHorizontal: 16,
    fontSize: 14,
    color: "#000",
  },

  bottom: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },

  nextButton: {
    height: 56,
    backgroundColor: "#2458FF",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },

  nextText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "600",
  },

  cancel: {
    textAlign: "center",
    fontSize: 14,
    color: "#888",
    marginBottom: 30,
  },
});
