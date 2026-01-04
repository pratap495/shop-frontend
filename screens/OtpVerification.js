import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  SafeAreaView,
  Dimensions,
  TextInput,
  Keyboard,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { BASE_URL } from "../services/apiService";

/* IMPORT YOUR IMAGES */
const avatarImg = require("../assets/image.png");
const bubbleImg = require("../assets/bubble 0111.png");
const bubbleImg2 = require("../assets/bubble 0222.png");

/* ---------------- RESPONSIVE SETUP ---------------- */

// Base design reference (Figma / iPhone 11)
const BASE_SIZE = 375;

// Screen dimensions
const { width, height } = Dimensions.get("window");

// Always use shortest side
const SCREEN_BASE = Math.min(width, height);

// Scale function
const scale = (size) => (SCREEN_BASE / BASE_SIZE) * size;

// Clamp function
const clamp = (value, min, max) =>
  Math.min(Math.max(value, min), max);

export default function OtpVerification({ onNext, onBack, email }) {

  const OTP_LENGTH = 6;
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {
    Keyboard.dismiss();
    if (otp.length !== OTP_LENGTH) {
      Alert.alert("Input Error", "Please enter the full 6-digit code.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${BASE_URL}/auth/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email, otp: otp }),
      });

      const data = await response.json();

      if (response.ok) {
        onNext(otp);
      } else {
        Alert.alert("Verification Failed", data.detail || "Invalid OTP. Please try again.");
      }
    } catch (error) {
      Alert.alert("Error", "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${BASE_URL}/auth/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email }),
      });

      if (response.ok) {
        Alert.alert("Success", "OTP has been resent to your email.");
      } else {
        Alert.alert("Error", "Failed to resend OTP. Please try again.");
      }
    } catch (error) {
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
          <Image source={avatarImg} style={styles.avatar} />
        </View>

        <Text style={styles.title}>Password Recovery</Text>

        <Text style={styles.subtitle}>
          Enter 6-digits code we sent you{"\n"}on your email
        </Text>

        <Text style={styles.contactText}>{email || "email@example.com"}</Text>

        {/* OTP INPUT */}
        <View style={styles.otpRow}>
          {[...Array(OTP_LENGTH)].map((_, index) => (
            <View
              key={index}
              style={[
                styles.otpDot,
                otp.length > index && styles.otpDotFilled,
              ]}
            />
          ))}

          {/* Hidden numeric-only input */}
          <TextInput
  value={otp}
  onChangeText={(text) => {
    const numericText = text.replace(/[^0-9]/g, "");
    const finalOtp = numericText.slice(0, OTP_LENGTH);
    setOtp(finalOtp);

  }}
  keyboardType="number-pad"
  maxLength={OTP_LENGTH}
  autoFocus
  style={styles.hiddenInput}
/>

        </View>
      </View>

      {/* Bottom Actions */}
      <View style={styles.bottom}>
        {loading && (
          <ActivityIndicator size="large" color="#2458FF" style={{ marginBottom: 20 }} />
        )}

        <Pressable 
          style={[styles.verifyButton, otp.length !== OTP_LENGTH && styles.disabledButton]} 
          onPress={handleVerify}
          disabled={otp.length !== OTP_LENGTH || loading}
        >
          <Text style={styles.verifyText}>Verify</Text>
        </Pressable>

        <Pressable style={styles.sendAgainButton} onPress={handleResendOtp} disabled={loading}>
          <Text style={styles.sendAgainText}>Send Again</Text>
        </Pressable>

        <Pressable onPress={onBack}>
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
    marginBottom: 10,
  },

  contactText: {
    marginTop: 10,
    fontSize: 15,
    fontWeight: "600",
    color: "#222",
  },

  otpRow: {
    flexDirection: "row",
    marginTop: 24,
    position: "relative",
  },

  otpDot: {
    width: 20,
    height: 20,
    borderRadius: 5,
    backgroundColor: "#E1E5FF",
    marginHorizontal: 6,
  },

  otpDotFilled: {
    backgroundColor: "#2458FF",
  },

  hiddenInput: {
    position: "absolute",
    opacity: 0,
    width: "100%",
    height: "100%",
  },

  bottom: {
    paddingHorizontal: 24,
    paddingBottom: 28,
  },

  verifyButton: {
    height: 54,
    backgroundColor: "#2458FF",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },

  verifyText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "600",
  },

  disabledButton: {
    backgroundColor: "#A5C0FF",
  },

  sendAgainButton: {
    height: 54,
    backgroundColor: "#FF5A8A",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 18,
  },

  sendAgainText: {
    color: "#FFF",
    fontSize: 15,
    fontWeight: "600",
  },

  cancel: {
    textAlign: "center",
    fontSize: 14,
    color: "#999",
  },
});
