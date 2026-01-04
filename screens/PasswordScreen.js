import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  StatusBar,
  TouchableOpacity,
  useWindowDimensions,
  TextInput,
  Platform,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  ScrollView,
} from "react-native";
import { useFonts } from "expo-font";
import { Ionicons } from "@expo/vector-icons";
import { loginUser, saveUserSession } from "../services/apiService";

const bubble01 = require("../assets/bubble 01.png");
const bubble02 = require("../assets/bubble 02.png");
const avatar = require("../assets/artist-2.png");

export default function PasswordScreen({ onNext, email, onForgotPassword }) {   // ✅ FIX 1
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ message: "", type: "" });

  const { width, height } = useWindowDimensions();

  const baseWidth = 390;
  const baseHeight = 844;
  const scale = Math.min(width / baseWidth, height / baseHeight);

  const [fontsLoaded] = useFonts({
    "Raleway-Bold": require("../assets/fonts/Raleway-Bold.ttf"),
    "Nunito-Regular": require("../assets/fonts/NunitoSans-Regular.ttf"),
  });

  const handleLogin = async () => {
    setStatus({ message: "", type: "" });

    if (!email) {
      Alert.alert("Error", "Email is missing. Please go back and enter your email again.");
      return;
    }

    if (!password) {
      setStatus({ message: "Please enter your password.", type: "error" });
      return;
    }

    setLoading(true);
    try {
      const data = await loginUser(email, password);
      await saveUserSession({
        token: data.token,
        email: email,
        username: data.username
      });
      setStatus({ message: "Login successful!", type: "success" });
      setTimeout(() => {
        onNext && onNext();
      }, 1000);
    } catch (error) {
      setStatus({ message: error.message || "Login failed", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  if (!fontsLoaded) return null;

  return (
    <>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          style={{ flex: 1, backgroundColor: "#FFFFFF" }}
          contentContainerStyle={{ minHeight: height }}
          showsVerticalScrollIndicator={false}
          bounces={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={[styles.screen, { width, height }]}>
        {/* 🔵 Bubble 02 */}
        <Image
          source={bubble02}
          style={[
            styles.bubble,
            {
              width: 423 * scale,
              height: 342 * scale,
              top: -12 * scale,
              left: -46 * scale,
            },
          ]}
        />

        {/* 🔵 Bubble 01 */}
        <Image
          source={bubble01}
          style={[
            styles.bubble,
            {
              width: 422 * scale,
              height: 282 * scale,
              top: -11 * scale,
              left: -88 * scale,
            },
          ]}
        />

        {/* 👤 Avatar */}
        <Image
          source={avatar}
          style={[
            styles.avatar,
            {
              width: 106 * scale,
              height: 106 * scale,
              top: 148 * scale,
            },
          ]}
        />

        {/* Status Message */}
        {status.message ? (
          <Text
            style={[
              styles.statusMsg,
              { top: 590 * scale },
              status.type === "error" ? styles.errorMsg : styles.successMsg,
            ]}
          >
            {status.message}
          </Text>
        ) : null}

        {/* 👋 Greeting */}
        <Text
          style={[
            styles.title,
            {
              top: 282 * scale,
              fontSize: 28 * scale,
            },
          ]}
        >
          Hello, Pratap!!
        </Text>

        <Text
          style={[
            styles.subtitle,
            {
              top: 348 * scale,
              fontSize: 19 * scale,
            },
          ]}
        >
          Type your password
        </Text>

        {/* 🔐 Password Input (Single Box) */}
        <TextInput
          placeholder="Password"
          placeholderTextColor="#B0B0B0"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          style={[
            styles.input,
            {
              top: 406 * scale,
              height: 52 * scale,
              borderRadius: 59 * scale,
              paddingHorizontal: 20 * scale,
              fontSize: 16 * scale,
              width: width * 0.85,
            },
          ]}
        />

        {/* Forgot Password */}
        <TouchableOpacity
          style={[styles.forgotPassBtn, { top: 468 * scale, width: width * 0.85 }]}
          onPress={onForgotPassword}
        >
          <Text style={styles.forgotPassText}>Forgot Password?</Text>
        </TouchableOpacity>

        {/* Login Button */}
        <TouchableOpacity
          style={[styles.button, { top: 510 * scale, width: width * 0.85, height: 61 * scale, borderRadius: 31 * scale }]}
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={[styles.buttonText, { fontSize: 18 * scale }]}>Login</Text>
          )}
        </TouchableOpacity>

        {/* 🔁 Not You */}
        <View
          style={[
            styles.notYouRow,
            {
              bottom: 80 * scale,
            },
          ]}
        >
          {/* <Text style={[styles.notYouText, { fontSize: 15 * scale }]}>
            Not you?
          </Text> */}

          {/* <TouchableOpacity style={styles.arrowBtn}>
            <Ionicons name="arrow-forward" size={18 * scale} color="#fff" />
          </TouchableOpacity> */}
        </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </>
  );
}


const styles = StyleSheet.create({
  screen: {
    backgroundColor: "#FFFFFF",
  },

  bubble: {
    position: "absolute",
    resizeMode: "contain",
  },

  avatar: {
    position: "absolute",
    alignSelf: "center",
    borderRadius: 999,
  },

  title: {
    position: "absolute",
    alignSelf: "center",
    fontFamily: "Raleway-Bold",
    color: "#202020",
  },

  subtitle: {
    position: "absolute",
    alignSelf: "center",
    fontFamily: "Nunito-Regular",
    color: "#000000",
  },

  input: {
    position: "absolute",
    alignSelf: "center",
    backgroundColor: "#F8F8F8",
    fontFamily: "Nunito-Regular",
    color: "#202020",
  },

  button: {
    position: "absolute",
    alignSelf: "center",
    backgroundColor: "#004BFE",
    alignItems: "center",
    justifyContent: "center",
  },

  buttonText: {
    fontFamily: "Raleway-Bold",
    color: "#FFFFFF",
  },

  notYouRow: {
    position: "absolute",
    flexDirection: "row",
    alignSelf: "center",
    alignItems: "center",
    gap: 12,
  },

  notYouText: {
    fontFamily: "Nunito-Regular",
    color: "#202020",
    opacity: 0.9,
  },

  arrowBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#004BFE",
    alignItems: "center",
    justifyContent: "center",
  },

  statusMsg: {
    position: "absolute",
    alignSelf: "center",
    fontSize: 18,
    fontWeight: "600",
  },
  errorMsg: {
    color: "red",
  },
  successMsg: {
    color: "green",
  },
  forgotPassBtn: {
    position: "absolute",
    alignSelf: "center",
    alignItems: "flex-end",
  },
  forgotPassText: {
    fontFamily: "Nunito-Regular",
    color: "#004BFE",
    fontSize: 14,
    fontWeight: "600",
  },
});
