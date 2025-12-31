import React, { useEffect, useRef, useState } from "react";
import {
  FlatList,
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

/* ---------------- MOCK DATA ---------------- */
const PRODUCTS = [
  { id: "1", name: "Apple iPhone 16", price: "₹89,999", image: "https://picsum.photos/300?1" },
  { id: "2", name: "Apple iPhone 16 Pro", price: "₹1,19,999", image: "https://picsum.photos/300?2" },
  { id: "3", name: "Apple iPhone 15", price: "₹69,999", image: "https://picsum.photos/300?3" },
  { id: "4", name: "Apple iPhone 14", price: "₹59,999", image: "https://picsum.photos/300?4" },
];

const TOP_SEARCH = [
  "https://picsum.photos/100?phone",
  "https://picsum.photos/100?watch",
  "https://picsum.photos/100?shirt",
  "https://picsum.photos/100?shoe",
  "https://picsum.photos/100?bag",
];

const BANNERS = [
  "https://picsum.photos/800/400?1",
  "https://picsum.photos/800/400?2",
  "https://picsum.photos/800/400?3",
  "https://picsum.photos/800/400?4",
  "https://picsum.photos/800/400?5",
];

export default function HomePage() {
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;

  const [search, setSearch] = useState("");
  const [bannerIndex, setBannerIndex] = useState(0);
  const bannerRef = useRef(null);

  const filteredProducts = PRODUCTS.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  /* ---------------- AUTO SLIDE BANNER ---------------- */
  useEffect(() => {
    const timer = setInterval(() => {
      const nextIndex = (bannerIndex + 1) % BANNERS.length;
      setBannerIndex(nextIndex);
      bannerRef.current?.scrollToIndex({ index: nextIndex, animated: true });
    }, 3000);

    return () => clearInterval(timer);
  }, [bannerIndex]);

  const bannerWidth = width - (isTablet ? 80 : 40);
  const bannerHeight = isTablet ? 220 : 120;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* ================= HEADER ================= */}
        <View style={styles.header}>
          <Text style={[styles.shopText, { fontSize: isTablet ? 28 : 24 }]}>
            Shop
          </Text>

          <View style={styles.searchBox}>
            <Ionicons name="search-outline" size={18} color="#999" />

            <TextInput
              placeholder="Search"
              value={search}
              onChangeText={setSearch}
              style={styles.searchInput}
            />

            <Ionicons
              name="camera-outline"
              size={width < 360 ? 18 : 20}
              color="#0A5BFF"
            />
          </View>
        </View>

        {/* ================= BANNER ================= */}
        <View style={styles.banner}>
          <FlatList
            ref={bannerRef}
            data={BANNERS}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            keyExtractor={(_, i) => i.toString()}
            onMomentumScrollEnd={(e) => {
              const index = Math.round(
                e.nativeEvent.contentOffset.x / bannerWidth
              );
              setBannerIndex(index);
            }}
            renderItem={({ item }) => (
              <Image
                source={{ uri: item }}
                style={{
                  width: bannerWidth,
                  height: bannerHeight,
                  borderRadius: 16,
                }}
              />
            )}
          />

          <View style={styles.dotsContainer}>
            {BANNERS.map((_, i) => (
              <View
                key={i}
                style={[
                  styles.dot,
                  bannerIndex === i && styles.activeDot,
                ]}
              />
            ))}
          </View>
        </View>

        {/* ================= TOP SEARCH ================= */}
        <Text style={[styles.sectionTitle, { fontSize: isTablet ? 22 : 18 }]}>
          Top Search
        </Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {TOP_SEARCH.map((img, i) => (
            <Image
              key={i}
              source={{ uri: img }}
              style={{
                width: isTablet ? 80 : 64,
                height: isTablet ? 80 : 64,
                borderRadius: isTablet ? 40 : 32,
                marginLeft: 20,
                marginBottom: 18,
              }}
            />
          ))}
        </ScrollView>

        {/* ================= SEARCH BAR ================= */}
        <View style={styles.resultsSearchContainer}>
          <View style={styles.resultsSearchBox}>
            <Ionicons name="search-outline" size={18} color="#999" />
            <TextInput
              placeholder="Search product"
              value={search}
              onChangeText={setSearch}
              style={styles.searchInput}
            />
          </View>

          <Pressable style={styles.searchBtn}>
            <Ionicons name="search" size={20} color="#fff" />
          </Pressable>
        </View>

        {/* ================= PRODUCTS ================= */}
        <View style={styles.productGrid}>
          {filteredProducts.length ? (
            filteredProducts.map(item => (
              <View
                key={item.id}
                style={[
                  styles.productCard,
                  { width: isTablet ? "31%" : "48%" },
                ]}
              >
                <Image
                  source={{ uri: item.image }}
                  style={[
                    styles.productImg,
                    { height: isTablet ? 180 : 120 },
                  ]}
                />
                <Text style={styles.productName}>{item.name}</Text>
                <Text style={styles.productPrice}>{item.price}</Text>
              </View>
            ))
          ) : (
            <Text style={styles.noResult}>No products found</Text>
          )}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 16,
    gap: 12,
  },

  shopText: {
    fontWeight: "700",
    flexShrink: 1, // 🔥 FIX
  },

  searchBox: {
    flex: 1,
    height: 40,
    backgroundColor: "#F3F3F3",
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    overflow: "hidden", // 🔥 FIX
  },

  searchInput: {
    flex: 1,
    marginHorizontal: 8,
    fontSize: 14,
    minWidth: 0, // 🔥 FIX
  },

  banner: {
    margin: 20,
  },

  dotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 8,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#ccc",
    marginHorizontal: 4,
  },

  activeDot: {
    backgroundColor: "#0A5BFF",
    width: 18,
  },

  sectionTitle: {
    fontWeight: "700",
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 10,
  },

  resultsSearchContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    marginVertical: 10,
  },

  resultsSearchBox: {
    flex: 1,
    height: 48,
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },

  searchBtn: {
    width: 48,
    height: 48,
    backgroundColor: "#0A5BFF",
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 12,
  },

  productGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 40,
  },

  productCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 10,
    marginBottom: 16,
    elevation: 3,
  },

  productImg: {
    width: "100%",
    borderRadius: 12,
    marginBottom: 8,
  },

  productName: {
    fontSize: 14,
    fontWeight: "600",
  },

  productPrice: {
    fontSize: 13,
    color: "#0A5BFF",
    marginTop: 4,
  },

  noResult: {
    width: "100%",
    textAlign: "center",
    marginTop: 20,
    color: "#999",
  },
});
