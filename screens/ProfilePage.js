import React, { useState, useEffect } from "react";
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { getUserSession, clearUserSession } from "../services/apiService";

const img =
  "https://maxzen.tech/static/media/hero.f3235c41eadad8b0b6b5.gif";

export default function ProfilePage({ navigation, onLogout }) {
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;
  const isLargePhone = width >= 380;
  const [username, setUsername] = useState("User");

  useEffect(() => {
    const loadUser = async () => {
      const session = await getUserSession();
      if (session) {
        let name = session.username;

        // Fallback to email if username is missing
        if (!name && session.email) {
          name = session.email.split('@')[0];
        }

        if (name) {
          setUsername(name.charAt(0).toUpperCase() + name.slice(1));
        }
      }
    };

    loadUser();
    const unsubscribe = navigation?.addListener('focus', loadUser);
    return unsubscribe;
  }, [navigation]);

  const handleLogout = async () => {
    await clearUserSession();
    onLogout && onLogout();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* HEADER */}
        <View style={[styles.header, (isTablet || isLargePhone) && { paddingTop: 44 }]}>
          <View style={styles.avatarWrapper}>
            <Image source={{ uri: img }} style={styles.avatar} />
          </View>

          <View style={styles.headerIcons}>
            <View style={styles.iconButton}>
              <Ionicons
                name="notifications-outline"
                size={18}
                color="#0A5BFF"
              />
            </View>

            <View style={[styles.iconButton, styles.iconSpacing]}>
              <Ionicons
                name="chatbubble-outline"
                size={18}
                color="#0A5BFF"
              />
            </View>

          <TouchableOpacity style={[styles.iconButton, styles.iconSpacing]} onPress={handleLogout}>
              <Ionicons
              name="log-out-outline"
                size={18}
                color="#0A5BFF"
              />
          </TouchableOpacity>
          </View>
        </View>

        {/* GREETING */}
        <View style={styles.profileRow}>
          <Text style={[styles.helloText, (isTablet || isLargePhone) && { fontSize: 34 }]}>Hello, {username}!</Text>
        </View>

        {/* ANNOUNCEMENT */}
        <View style={styles.announcementCard}>
          <Text style={styles.announcementText}>Announcement</Text>
          <View style={styles.arrowBlue}>
            <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
          </View>
        </View>

        {/* RECENTLY VIEWED */}
        {/* <Text style={styles.sectionTitle}>Recently viewed</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {[1, 2, 3, 4, 5].map((item) => (
            <Image
              key={item}
              source={{ uri: "https://picsum.photos/100" }}
              style={styles.recentImage}
            />
          ))}
        </ScrollView> */}

        {/* MY ORDERS */}
        <Text style={[styles.sectionTitle, (isTablet || isLargePhone) && { fontSize: 22 }]}>My Orders</Text>

        <View style={styles.orderTabs}>
          <Text style={styles.tabActive}>To Pay</Text>
          <Text style={styles.tab}>To Receive</Text>
          <Text style={styles.tab}>To Review</Text>
        </View>

        {/* ORDER CARD */}
        <View style={styles.orderCard}>
          <Image
            source={{ uri: "https://picsum.photos/100" }}
            style={styles.orderImage}
          />
          <View>
            <Text style={styles.orderTitle}>My Orders</Text>
            <Text style={styles.orderText}>Order Date</Text>
            <Text style={styles.orderText}>Price</Text>
            <Text style={styles.orderText}>Delivery Date</Text>
          </View>
        </View>

        {/* MOST POPULAR */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, (isTablet || isLargePhone) && { fontSize: 22 }]}>Most Popular</Text>
          <View style={styles.seeAllRow}>
            <Text style={styles.seeAllText}>See All</Text>
            <Ionicons
              name="arrow-forward-circle"
              size={20}
              color="#0A5BFF"
            />
          </View>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {[{ tag: "New" }, { tag: "Sale" }, { tag: "Hot" }].map(
            (item, index) => (
              <View key={index} style={styles.popularCard}>
                <Image
                  source={{
                    uri:
                      "https://picsum.photos/200/200?random=" +
                      index,
                  }}
                  style={styles.popularImage}
                />
                <View style={styles.popularInfo}>
                  <Text style={styles.price}>₹1780</Text>
                  <Ionicons name="heart" size={14} color="#0A5BFF" />
                </View>
                <Text style={styles.popularTag}>{item.tag}</Text>
              </View>
            )
          )}
        </ScrollView>

        {/* CATEGORIES */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, (isTablet || isLargePhone) && { fontSize: 22 }]}>Categories</Text>
        </View>

        <View style={styles.categoryGrid}>
          {[
            { name: "Clothing", image: { uri: "https://picsum.photos/300/300?cat=clothing" } },
            { name: "Shoes", image: require("../assets/shoe.jpeg") },
            { name: "Bags", image: require("../assets/bags.jpeg") },
            { name: "Accessories", image: { uri: "https://picsum.photos/300/300?cat=3" } },
          ].map(
            (item, index) => (
              <View key={index} style={styles.categoryCard}>
                <Image
                  source={item.image}
                  style={styles.categoryImage}
                />
                <View style={styles.categoryOverlay}>
                  <Text style={styles.categoryTitle}>{item.name}</Text>
                  <Text style={styles.categoryCount}>240 items</Text>
                </View>
              </View>
            )
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  /* ===== SAFE AREA ===== */
  safe: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  scroll: {
    paddingBottom: 120,
  },

  /* ===== HEADER ===== */
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 28,
    marginBottom: 6,
  },

  avatarWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#FFF",
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
  },

  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },

  headerIcons: {
    flexDirection: "row",
    alignItems: "center",
  },

  iconButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#F4F6FA",
    alignItems: "center",
    justifyContent: "center",
  },

  iconSpacing: {
    marginLeft: 10,
  },

  /* ===== GREETING ===== */
  profileRow: {
    marginHorizontal: 20,
    marginTop: 6,
  },

  helloText: {
    fontSize: 26,
    fontWeight: "700",
    color: "#111",
    lineHeight: 34,
  },

  /* ===== ANNOUNCEMENT ===== */
  announcementCard: {
    marginHorizontal: 20,
    marginTop: 16,
    backgroundColor: "#F6F7F9",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  announcementText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111",
  },

  arrowBlue: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#0A5BFF",
    alignItems: "center",
    justifyContent: "center",
  },

  /* ===== SECTION HEADER ===== */
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 20,
    marginTop: 28,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111",
    marginLeft: 20,
    marginBottom: 8,
    marginTop: 12,
  },

  seeAllRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  seeAllText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#0A5BFF",
    marginRight: 4,
  },

  /* ===== RECENTLY VIEWED ===== */
  recentImage: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginLeft: 20,
    marginTop: 8,
  },

  /* ===== ORDER TABS ===== */
  orderTabs: {
    flexDirection: "row",
    marginHorizontal: 20,
    marginBottom: 8,
    marginTop: 4,
  },

  tabActive: {
    backgroundColor: "#E8F0FF",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    color: "#0A5BFF",
    fontWeight: "600",
    marginRight: 8,
    fontSize: 13,
  },

  tab: {
    backgroundColor: "#F2F2F2",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    fontSize: 13,
    color: "#666",
  },

  /* ===== ORDER CARD ===== */
  orderCard: {
    flexDirection: "row",
    backgroundColor: "#fbf5f5ff",
    marginHorizontal: 20,
    marginTop: 12,
    padding: 12,
    borderRadius: 14,
    elevation: 2,
  },

  orderImage: {
    width: 72,
    height: 72,
    borderRadius: 12,
    marginRight: 12,
  },

  orderTitle: {
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 4,
    color: "#111",
  },

  orderText: {
    fontSize: 12,
    color: "#0A5BFF",
    marginBottom: 2,
  },

  /* ===== MOST POPULAR ===== */
  popularCard: {
    width: 130,
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 10,
    marginLeft: 20,
    elevation: 3,
  },

  popularImage: {
    width: "100%",
    height: 100,
    borderRadius: 10,
    marginBottom: 8,
  },

  popularInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  price: {
    fontSize: 13,
    fontWeight: "700",
  },

  popularTag: {
    fontSize: 11,
    color: "#666",
    marginTop: 4,
  },

  /* ===== CATEGORIES ===== */
  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginHorizontal: 20,
    marginTop: 12,
  },

  categoryCard: {
    width: "48%",
    height: 150,
    borderRadius: 14,
    overflow: "hidden",
    marginBottom: 12,
    elevation: 3,
  },

  categoryImage: {
    width: "100%",
    height: "100%",
  },

  categoryOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 10,
    backgroundColor: "rgba(0,0,0,0.45)",
  },

  categoryTitle: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },

  categoryCount: {
    fontSize: 11,
    color: "#EEE",
  },
});