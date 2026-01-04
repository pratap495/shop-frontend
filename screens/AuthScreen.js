import React, { useState } from "react";
import {
  Image,
  Pressable,
  Alert,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { registerUser } from "../services/apiService";

/* ---------- ASSETS ---------- */
const img = require("../assets/Upload Photo.png");
const bubble = require("../assets/bubble 011.png");
const bubble2 = require("../assets/bubble 022.png");

export default function AuthScreen({ onDone, onCancel }) {
  const { width } = useWindowDimensions();

  // State for input fields and password visibility
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [status, setStatus] = useState({ message: "", type: "" });
  const [focusedInput, setFocusedInput] = useState(null);


  const handleRegister = async () => {
    setStatus({ message: "", type: "" });

    // --- Client-side validation ---
    if (!email || !password || !confirmPassword) {
      setStatus({ message: "Please fill in all fields.", type: "error" });
      return;
    }
    if (password !== confirmPassword) {
      setStatus({ message: "The passwords do not match.", type: "error" });
      return;
    }

    try {
      // Sending email as username to satisfy potential backend requirements
      await registerUser({ email, password, username: email });

      // Clear input fields
      setEmail("");
      setPassword("");
      setConfirmPassword("");

      setStatus({ message: "Account created successfully! Redirecting...", type: "success" });

      setTimeout(() => {
        onDone();
      }, 2000);
    } catch (error) {
      setStatus({ message: error.message || "Registration failed", type: "error" });
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <ScrollView
        style={styles.loginContainer}
        contentContainerStyle={{ paddingBottom: 50 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
      {/* Background bubbles */}
      <Image source={bubble2} style={styles.bubbleTop} resizeMode="contain" />
      <Image source={bubble} style={styles.bubbleRight} resizeMode="contain" />

      {/* Status Message */}
      {status.message ? (
        <Text
          style={[
            styles.statusMsg,
            status.type === "error" ? styles.errorMsg : styles.successMsg,
          ]}
        >
          {status.message}
        </Text>
      ) : null}

      {/* Title */}
      <Text style={styles.title}>
        Create{"\n"}Account
      </Text>

      {/* Upload Photo */}
      <View style={styles.uploadBox}>
        <Image source={img} style={styles.uploadImage} resizeMode="contain" />
      </View>

      {/* Email */}
      <View
        style={[
          styles.passwordWrapper,
          focusedInput === "email" && styles.focusedWrapper,
        ]}
      >
        <TextInput
          placeholder="Email"
          placeholderTextColor="#B0B0B0"
          underlineColorAndroid="transparent"
          style={styles.passwordInput}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          onFocus={() => setFocusedInput("email")}
          onBlur={() => setFocusedInput(null)}
        />
      </View>


      {/* Password */}
      <View
        style={[
          styles.passwordWrapper,
          focusedInput === "password" && styles.focusedWrapper,
        ]}
      >
        <TextInput
          placeholder="Password"
          secureTextEntry={!showPassword}
          placeholderTextColor="#B0B0B0"
          underlineColorAndroid="transparent"
          style={styles.passwordInput}
          value={password}
          onChangeText={setPassword}
          onFocus={() => setFocusedInput("password")}
          onBlur={() => setFocusedInput(null)}
        />
        <Pressable onPress={() => setShowPassword(!showPassword)}>
          <Ionicons
            name={showPassword ? "eye-off-outline" : "eye-outline"}
            size={22}
            color="#8e8e8e"
          />
        </Pressable>
      </View>


      {/* Confirm Password */}
      <View
        style={[
          styles.passwordWrapper,
          focusedInput === "confirmPassword" && styles.focusedWrapper,
        ]}
      >
        <TextInput
          placeholder="Confirm Password"
          secureTextEntry={!showConfirmPassword}
          placeholderTextColor="#B0B0B0"
          underlineColorAndroid="transparent"
          style={styles.passwordInput}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          onFocus={() => setFocusedInput("confirmPassword")}
          onBlur={() => setFocusedInput(null)}
        />
        <Pressable onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
          <Ionicons
            name={showConfirmPassword ? "eye-off-outline" : "eye-outline"}
            size={22}
            color="#8e8e8e"
          />
        </Pressable>
      </View>


      {/* Done Button */}
      <Pressable
        style={[styles.primaryButton, { width: width * 0.9 }]}
        onPress={handleRegister}
      >
        <Text style={styles.primaryButtonText}>Done</Text>
      </Pressable>

      {/* Cancel */}
      <Pressable onPress={onCancel}>
        <Text style={styles.cancelText}>Cancel</Text>
      </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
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

  focusedWrapper: {
  borderWidth: 2,
  borderColor: "#0A5BFF",
},

  passwordWrapper: {
    width: "90%",
    height: 52,
    borderRadius: 32,
    backgroundColor: "#F5F5F5",
    marginTop: 32,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    overflow: "hidden",
  },

  passwordInput: {
  flex: 1,
  fontSize: 18,
  color: "#000",
  borderWidth: 0,
  backgroundColor: "transparent",
  paddingVertical: 0,
  paddingHorizontal: 0,
  ...Platform.select({
    web: {
      outlineStyle: "none",
    },
  }),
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

  statusMsg: {
    position: "absolute",
    top: 80,
    left: 30,
    fontSize: 14,
    fontWeight: "600",
  },
  errorMsg: {
    color: "red",
  },
  successMsg: {
    color: "green",
  },
});