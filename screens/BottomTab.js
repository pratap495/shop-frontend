import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function BottomTab({ activeRoute, onChange }) {
  const isActive = (route) => activeRoute === route;

  const renderTab = (route, icon) => (
    <Pressable
      key={route}
      onPress={() => onChange(route)}
      style={styles.tabItem}
    >
      <Ionicons
        name={icon}
        size={26}
        color={isActive(route) ? "#000000" : "#0A5BFF"}
      />

      {/* 🔥 Active underline */}
      {isActive(route) && <View style={styles.activeLine} />}
    </Pressable>
  );

  return (
    <View style={styles.bottomTab}>
      {renderTab("home", "home-outline")}
      {renderTab("wishlist", "heart-outline")}
      {/* {renderTab("orders", "document-text-outline")} */}
      {renderTab("cart", "bag-outline")}
      {renderTab("profile", "person-outline")}
    </View>
  );
}

const styles = StyleSheet.create({
  bottomTab: {
    height: 72,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderColor: "#EEE",
  },

  tabItem: {
    alignItems: "center",
    justifyContent: "center",
    width: 60,
  },

  activeLine: {
    marginTop: 6,
    width: 18,
    height: 3,
    borderRadius: 2,
    backgroundColor: "#000000",
  },
});
