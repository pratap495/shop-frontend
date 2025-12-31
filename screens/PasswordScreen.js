import React, { useState, useRef, useEffect } from "react";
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
} from "react-native";
import { useFonts } from "expo-font";
import { Ionicons } from "@expo/vector-icons";

const bubble01 = require("../assets/bubble 01.png");
const bubble02 = require("../assets/bubble 02.png");
const avatar = require("../assets/artist-2.png");

export default function PasswordScreen({ onNext }) {   // ✅ FIX 1
  const [pin, setPin] = useState("");
  const inputRef = useRef(null);

  const { width, height } = useWindowDimensions();

  const baseWidth = 390;
  const baseHeight = 844;
  const scale = Math.min(width / baseWidth, height / baseHeight);

  const [fontsLoaded] = useFonts({
    "Raleway-Bold": require("../assets/fonts/Raleway-Bold.ttf"),
    "Nunito-Regular": require("../assets/fonts/NunitoSans-Regular.ttf"),
  });

  // ✅ FIX 2: Auto-redirect when PIN complete
  useEffect(() => {
    if (pin.length === 4) {
      onNext && onNext();
    }
  }, [pin]);

  if (!fontsLoaded) return null;

  return (
    <>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />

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

        {/* 🔐 Password Input */}
        <TouchableOpacity
          activeOpacity={1}
          onPressIn={() => inputRef.current?.focus()}
          style={[
            styles.passwordRow,
            {
              top: 406 * scale,
              gap: 6 * scale,
            },
          ]}
        >
          {[0, 1, 2, 3].map((i) => (
            <View
              key={i}
              style={[
                styles.passwordBox,
                {
                  width: 49 * scale,
                  height: 50 * scale,
                  borderRadius: 10 * scale,
                },
              ]}
            >
              {pin.length > i && <View style={styles.dot} />}
            </View>
          ))}

          <TextInput
            ref={inputRef}
            value={pin}
            onChangeText={(text) => {
              if (/^\d*$/.test(text) && text.length <= 4) {
                setPin(text);
              }
            }}
            keyboardType={Platform.OS === "web" ? "numeric" : "number-pad"}
            maxLength={4}
            style={styles.hiddenInput}
          />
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
          <Text style={[styles.notYouText, { fontSize: 15 * scale }]}>
            Not you?
          </Text>

          <TouchableOpacity style={styles.arrowBtn}>
            <Ionicons name="arrow-forward" size={18 * scale} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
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

  passwordRow: {
    position: "absolute",
    flexDirection: "row",
    alignSelf: "center",
  },

  passwordBox: {
    backgroundColor: "#F8F8F8",
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {
  width: 10,
  height: 10,
  borderRadius: 5,
  backgroundColor: "#202020",
},

hiddenInput: {
  position: "absolute",
  opacity: 0,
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
});
