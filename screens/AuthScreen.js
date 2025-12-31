import React from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from "react-native";

/* ---------- ASSETS ---------- */
const img = require("../assets/Upload Photo.png");
const bubble = require("../assets/bubble 011.png");
const bubble2 = require("../assets/bubble 022.png");

export default function AuthScreen({ onDone, onCancel }) {
  const { width } = useWindowDimensions();

  return (
    <View style={styles.loginContainer}>
      {/* Background bubbles */}
      <Image source={bubble2} style={styles.bubbleTop} resizeMode="contain" />
      <Image source={bubble} style={styles.bubbleRight} resizeMode="contain" />

      {/* Title */}
      <Text style={styles.title}>
        Create{"\n"}Account
      </Text>

      {/* Upload Photo */}
      <View style={styles.uploadBox}>
        <Image source={img} style={styles.uploadImage} resizeMode="contain" />
      </View>

      {/* Email */}
      <TextInput
        placeholder="Email"
        placeholderTextColor="#B0B0B0"
        style={styles.input}
      />

      {/* Password */}
      <View style={styles.passwordWrapper}>
        <TextInput
          placeholder="Password"
          secureTextEntry
          placeholderTextColor="#B0B0B0"
          style={styles.passwordInput}
        />
        <Text style={styles.eyeIcon}>👁</Text>
      </View>

      {/* Phone */}
      <View style={styles.phoneWrapper}>
        <Text style={styles.countryIcon}>⌄</Text>
        <TextInput
          placeholder="Your number"
          placeholderTextColor="#B0B0B0"
          style={styles.phoneInput}
          keyboardType="phone-pad"
        />
      </View>

      {/* Done Button */}
      <Pressable
        style={[styles.primaryButton, { width: width * 0.9 }]}
        onPress={onDone}   // ✅ go to Home
      >
        <Text style={styles.primaryButtonText}>Done</Text>
      </Pressable>

      {/* Cancel */}
      <Pressable onPress={onCancel}>
        <Text style={styles.cancelText}>Cancel</Text>
      </Pressable>
    </View>
  );
}
const styles = StyleSheet.create({
  loginContainer: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    overflow: "hidden", // ✅ KEY FIX (prevents right white space)
  },

  title: {
    fontSize: 36,
    fontWeight: "700",
    marginTop: 122,
    marginLeft: 30,
  },

  uploadBox: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 32,
    marginLeft: 30,
    overflow: "hidden",
  },

  uploadImage: {
    width: 70,
    height: 70,
    marginLeft: 0,
  },

  /* BUBBLES */
  bubbleTop: {
    position: "absolute",
    top: -30,
    left: -20,
    width: 240,
    height: 240,
    zIndex: -1,
  },

  bubbleRight: {
    position: "absolute",
    top: 40,
    right: -60, // ✅ reduced overflow
    width: 180, // ✅ smaller width
    height: 260,
    zIndex: -1,
  },

  input: {
    width: "90%",
    height: 52,
    borderRadius: 32,
    backgroundColor: "#F5F5F5",
    paddingHorizontal: 16,
    marginTop: 32,
    alignSelf: "center",
  },

  passwordWrapper: {
    width: "90%",
    height: 52,
    borderRadius: 32,
    backgroundColor: "#F5F5F5",
    marginTop: 8,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
  },

  passwordInput: {
    flex: 1,
  },

  eyeIcon: {
    fontSize: 20,
    opacity: 0.6,
  },

  phoneWrapper: {
    width: "90%",
    height: 52,
    borderRadius: 32,
    backgroundColor: "#F5F5F5",
    marginTop: 8,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
  },

  countryIcon: {
    marginRight: 8,
    opacity: 0.6,
  },

  phoneInput: {
    flex: 1,
  },

  primaryButton: {
    height: 61,
    backgroundColor: "#0A5BFF",
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 32,
    alignSelf: "center",
  },

  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },

  cancelText: {
    marginTop: 16,
    alignSelf: "center",
    fontSize: 14,
    opacity: 0.9,
  },
});