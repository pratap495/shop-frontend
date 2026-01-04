import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  StatusBar,
  useWindowDimensions,
  ScrollView,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useFonts } from "expo-font";
import { checkEmailExists } from "../services/apiService";

const bubble01 = require("../assets/bubble 01.png");
const bubble02 = require("../assets/bubble 02.png");
const bubble03 = require("../assets/bubble 03.png");
const bubble04 = require("../assets/bubble 04.png");

export default function LoginScreen({ onNext, onCancel }) {   // ✅ FIX 1
  const { width, height } = useWindowDimensions();

  const baseWidth = 390;
  const baseHeight = 844;
  const scale = Math.min(width / baseWidth, height / baseHeight);

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const [fontsLoaded] = useFonts({
    "Raleway-Bold": require("../assets/fonts/Raleway-Bold.ttf"),
    "Nunito-Regular": require("../assets/fonts/NunitoSans-Regular.ttf"),
  });

  const handleNext = async () => {
    if (!email) {
      Alert.alert("Validation Error", "Please enter your email address.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert("Validation Error", "Please enter a valid email address.");
      return;
    }

    setLoading(true);
    try {
      console.log("Checking email:", email);
      const data = await checkEmailExists(email);
      console.log("Check email response:", data);

      if (data.exists) {
        onNext(email);
      } else {
        Alert.alert("Error", "Email not found. Please register first.");
      }
    } catch (error) {
      console.error("Check email error:", error);
      Alert.alert("Error", "Something went wrong. Please try again.");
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
        <View
          style={[
            styles.screen,
            {
              width,
              minHeight: height,
            },
          ]}
        >
          {/* BUBBLES */}
          <Image
            source={bubble02}
            style={[
              styles.bubble,
              {
                width: 423.53 * scale,
                height: 342.65 * scale,
                top: -11.67 * scale,
                left: -46.68 * scale,
              },
            ]}
          />

          <Image
            source={bubble01}
            style={[
              styles.bubble,
              {
                width: 422.87 * scale,
                height: 282.65 * scale,
                top: -11 * scale,
                left: -88.44 * scale,
                zIndex: 2,
              },
            ]}
          />

          <Image
            source={bubble03}
            style={[
              styles.bubble,
              {
                width: 137.56 * scale,
                height: 151.14 * scale,
                top: 249.24 * scale,
                right: -34 * scale,
              },
            ]}
          />

          <Image
            source={bubble04}
            style={[
              styles.bubble,
              {
                width: 373.53 * scale,
                height: 442.65 * scale,
                top: 459.24 * scale,
                right: -100 * scale,
              },
            ]}
          />

          {/* CONTENT */}
          <View
            style={[
              styles.content,
              {
                left: 20 * scale,
                right: 20 * scale,
                top: 380 * scale,
              },
            ]}
          >
            <Text
              style={[
                styles.title,
                { fontSize: 52 * scale, letterSpacing: -0.52 * scale },
              ]}
            >
              Login
            </Text>

            <View style={[styles.subtitleRow, { marginTop: 6 * scale }]}>
              <Text style={[styles.subtitle, { fontSize: 19 * scale }]}>
                Good to see you back!
              </Text>
              <Text style={[styles.heart, { fontSize: 16 * scale }]}> ♥</Text>
            </View>

            <TextInput
              placeholder="Email"
              placeholderTextColor="#E0E0E0"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              style={[
                styles.input,
                {
                  marginTop: 24 * scale,
                  height: 52 * scale,
                  borderRadius: 59 * scale,
                  paddingHorizontal: 20 * scale,
                  fontSize: 16 * scale,
                  borderWidth: 1,
                  borderColor: isFocused ? "#0A5BFF" : "transparent",
                },
              ]}
            />

            {/* ✅ FIX 2 */}
            <TouchableOpacity
              style={[
                styles.button,
                {
                  marginTop: 32 * scale,
                  height: 61 * scale,
                  borderRadius: 31 * scale,
                },
              ]}
              activeOpacity={0.85}
              onPress={handleNext}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#FFF" />
              ) : (
                <Text style={[styles.buttonText, { fontSize: 18 * scale }]}>
                  Next
                </Text>
              )}
            </TouchableOpacity>

            <Text
              style={[
                styles.cancel,
                { marginTop: 20 * scale, fontSize: 15 * scale },
              ]}
              onPress={onCancel}
            >
              Cancel
            </Text>
          </View>
        </View>
      </ScrollView>
      </KeyboardAvoidingView>
    </>
  );
}


const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  screen: {
    position: "relative",
    backgroundColor: "#FFFFFF",
    overflow: "hidden",
    alignSelf: "center",
    },


  bubble: {
    position: "absolute",
    resizeMode: "contain",
  },

  content: {
    position: "absolute",
  },

  title: {
    fontFamily: "Raleway-Bold",
    color: "#202020",
  },

  subtitleRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  subtitle: {
    fontFamily: "Nunito-Regular",
    color: "#202020",
  },

  heart: {
    color: "#000",
  },

  input: {
    backgroundColor: "#F8F8F8",
    fontFamily: "Nunito-Regular",
  },

  button: {
    backgroundColor: "#004BFE",
    alignItems: "center",
    justifyContent: "center",
  },

  buttonText: {
    fontFamily: "Raleway-Bold",
    color: "#FFFFFF",
  },

  cancel: {
    textAlign: "center",
    opacity: 0.9,
    fontFamily: "Nunito-Regular",
    color: "#202020",
  },
});
