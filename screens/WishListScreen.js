import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import BottomTab from "./BottomTab";

export default function WishlistScreen() {
  const wishlistCount = 0; // change later dynamically

  return (
    <SafeAreaView style={styles.safe}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          WishList <Text style={styles.count}>{wishlistCount}</Text>
        </Text>
      </View>

      {/* EMPTY STATE */}
      <View style={styles.centerContent}>
        <View style={styles.iconCircle}>
          <Ionicons name="heart-outline" size={40} color="#2458FF" />
        </View>

        <Text style={styles.emptyText}>Your wishlist is empty</Text>
      </View>

      
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  header: {
    marginTop: 26,
    marginLeft: 20,
  },

  headerTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#000",
  },

  count: {
    fontSize: 16,
    color: "#999",
  },

  centerContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  iconCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#ffffffff",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },

  emptyText: {
    fontSize: 16,
    color: "#777",
  },
});
