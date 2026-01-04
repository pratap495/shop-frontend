import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Animated,
  Easing,
  FlatList,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  useWindowDimensions,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { BASE_URL } from "../services/apiService";

/* ---------------- MOCK DATA ---------------- */
const PRODUCTS = [
  { id: "1", name: "Apple iPhone 16", price: "₹89,999", image: require("../assets/iphone2.jpeg") },
  { id: "2", name: "Apple iPhone 16 Pro", price: "₹1,19,999", image: require("../assets/iphone3.jpeg") },
  { id: "3", name: "Apple iPhone 15", price: "₹69,999", image: require("../assets/iphone4.jpeg") },
  { id: "4", name: "Apple iPhone 14", price: "₹59,999", image: require("../assets/iphone5.jpeg") },
  { id: "5", name: "Apple iPhone 15", price: "₹69,999", image: require("../assets/iphone4.jpeg") },
  { id: "6", name: "Apple iPhone 14", price: "₹59,999", image: require("../assets/iphone5.jpeg") },
];

// const TOP_SEARCH = [
//   "https://picsum.photos/100?phone",
//   "https://picsum.photos/100?watch",
//   "https://picsum.photos/100?shirt",
//   "https://picsum.photos/100?shoe",
//   "https://picsum.photos/100?bag",
// ];

const BANNERS = [
  require("../assets/poster2.jpeg"),
  require("../assets/poster3.jpeg"),
  require("../assets/poster4.jpeg"),
  require("../assets/poster5.jpeg"),
  require("../assets/poster6.jpeg"),
];

export default function HomePage() {
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;
  const isLargePhone = width >= 380;

  const [search, setSearch] = useState("");
  const [products, setProducts] = useState(PRODUCTS);
  const [loading, setLoading] = useState(false);
  const [bannerIndex, setBannerIndex] = useState(0);
  const bannerRef = useRef(null);
  
  // Pagination State
  const [requestId, setRequestId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageNumbers, setPageNumbers] = useState([]);

  // Preloader Animation
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (loading) {
      rotateAnim.setValue(0);
      Animated.loop(
        Animated.timing(rotateAnim, {
          toValue: 1,
          duration: 1200,
          easing: Easing.linear,
          useNativeDriver: true,
        })
      ).start();
    } else {
      rotateAnim.stopAnimation();
      rotateAnim.setValue(0);
    }
    return () => rotateAnim.stopAnimation();
  }, [loading]);

  const handleSearch = async () => {
    setLoading(true);
    setProducts([]); // Clear previous results
    try {
      // 1. Initiate Search
      const response = await fetch(`${BASE_URL}/products/search`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keyword: search }),
      });
      const data = await response.json();
      setRequestId(data.requestId);

      // 2. Poll for results (Page 1)
      pollResults(data.requestId, 1);
    } catch (error) {
      Alert.alert("Error", "Failed to fetch products. Please try again.");
      setLoading(false);
    } finally {
      // Loading state is handled in pollResults
    }
  };

  const handleBestDeals = async () => {
    if (!search.trim()) {
      Alert.alert("Input Required", "Please enter a keyword to find best deals.");
      return;
    }
    setLoading(true);
    setProducts([]); // Clear previous results
    try {
      // 1. Initiate Best Deals Search
      const response = await fetch(`${BASE_URL}/products/best-deals`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keyword: search }),
      });
      const data = await response.json();
      setRequestId(data.requestId);
      pollResults(data.requestId, 1);
    } catch (error) {
      Alert.alert("Error", "Failed to fetch best deals.");
      setLoading(false);
    }
  };

  const pollResults = async (reqId, page) => {
    try {
      const response = await fetch(
        `${BASE_URL}/products/results/${reqId}?page=${page}&limit=10`
      );
      const json = await response.json();

      if (json.status === "COMPLETED") {
        const rawData = json.data || [];
        const formattedResults = rawData.map((item, index) => ({
          id: index.toString(),
          name: item.title,
          price: item.price,
          image: item.thumbnail,
          rating: item.rating,
          reviews: item.reviews,
          source: item.source,
        }));

        setProducts(formattedResults);
        setCurrentPage(json.page);
        setPageNumbers(json.page_numbers || []);
        setLoading(false);
      } else {
        // Retry after 2 seconds
        setTimeout(() => pollResults(reqId, page), 2000);
      }
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  const handlePagePress = (page) => {
    if (requestId && page !== currentPage) {
      setLoading(true);
      pollResults(requestId, page);
    }
  };

  const renderPaginationNumbers = () => {
    let visiblePages = pageNumbers;
    if (pageNumbers.length > 3) {
      let start = Math.max(1, currentPage - 1);
      let end = Math.min(pageNumbers.length, start + 2);
      if (end - start < 2) {
        start = Math.max(1, end - 2);
      }
      visiblePages = pageNumbers.slice(start - 1, end);
    }
    return visiblePages.map((num) => (
      <TouchableOpacity
        key={num}
        style={[
          styles.pageButton,
          currentPage === num && styles.activePageButton,
        ]}
        onPress={() => handlePagePress(num)}
      >
        <Text
          style={[
            styles.pageText,
            currentPage === num && styles.activePageText,
          ]}
        >
          {num}
        </Text>
      </TouchableOpacity>
    ));
  };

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
  // const bannerHeight = isTablet ? 220 : 120;
  const bannerHeight = isTablet ? 220 : isLargePhone ? 150 : 120;


  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const counterSpin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "-360deg"],
  });

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* ================= HEADER ================= */}
        <View style={[styles.header, (isTablet || isLargePhone) && { paddingTop: isTablet ? 60 : 44 }]}>
          <Text style={[styles.shopText,  { fontSize: isTablet ? 32 : (isLargePhone ? 30 : 24) }]}>
            Shop
          </Text>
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
                source={item}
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
        {/* <Text style={[styles.sectionTitle, { fontSize: isTablet ? 22 : 18 }]}>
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
        </ScrollView> */}

        {/* ================= SEARCH BAR ================= */}
        <View style={styles.resultsSearchContainer}>
          <View style={styles.resultsSearchBox}>
            <Ionicons name="search-outline" size={18} color="#999" />
            <TextInput
              placeholder="Search product"
              value={search}
              onChangeText={setSearch}
              underlineColorAndroid="transparent"
              style={styles.searchInput}
            />
          </View>

          <TouchableOpacity
            style={styles.searchBtn}
            activeOpacity={0.8}
            onPress={handleSearch}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <Ionicons name="search" size={20} color="#fff" />
            )}
          </TouchableOpacity>
        </View>

        {/* ================= BEST DEAL BUTTON ================= */}
        <TouchableOpacity
          style={styles.bestDealButton}
          onPress={handleBestDeals}
          disabled={loading}
        >
          <Text style={styles.bestDealText}>Get Best 5 Deals</Text>
        </TouchableOpacity>

        {/* ================= PRODUCTS ================= */}
        <View style={styles.productGrid}>
          {loading ? (
            <View style={styles.loaderContainer}>
              <Animated.View style={[styles.loaderRotator, { transform: [{ rotate: spin }] }]}>
                <Animated.Image
                  source={{ uri: "https://img.icons8.com/color/96/amazon.png" }}
                  style={[styles.loaderIcon, { transform: [{ rotate: counterSpin }] }]}
                />
                <Animated.Image
                  source={require("../assets/flipcart.webp")}
                  style={[styles.loaderIcon, { transform: [{ rotate: counterSpin }] }]}
                />
              </Animated.View>
              <Text style={styles.loaderText}>Searching Best Deals...</Text>
            </View>
          ) : products.length ? (
            products.map(item => (
              <View
                key={item.id}
                style={[
                  styles.productCard,
                  { width: isTablet ? "31%" : "48%" },
                ]}
              >
                <Image
                  source={typeof item.image === 'string' ? { uri: item.image } : item.image}
                  style={[
                    styles.productImg,
                    { height: isTablet ? 180 : 120 },
                  ]}
                  resizeMode="contain"
                />
                <Text style={[styles.productName, (isTablet || isLargePhone) && { fontSize: isTablet ? 18 : 16 }]} numberOfLines={2}>
                  {item.name}
                </Text>
                <Text style={[styles.productPrice, (isTablet || isLargePhone) && { fontSize: isTablet ? 16 : 15 }]}>{item.price}</Text>
                {item.source && (
                  <Text style={[styles.productSource, { color: item.source === 'Amazon' ? '#FF9900' : '#2874F0' }]}>
                    {item.source}
                  </Text>
                )}
                {item.rating ? (
                  <View style={styles.ratingRow}>
                    <Ionicons name="star" size={12} color="#FFD700" />
                    <Text style={styles.ratingText}>{item.rating} ({item.reviews})</Text>
                  </View>
                ) : null}
              </View>
            ))
          ) : (
            <Text style={styles.noResult}>No products found</Text>
          )}
        </View>

        {/* ================= PAGINATION ================= */}
        {pageNumbers.length > 1 && (
          <View style={styles.paginationContainer}>
            {/* Previous Arrow */}
            <TouchableOpacity
              style={[styles.pageButton, currentPage === 1 && styles.disabledButton]}
              onPress={() => handlePagePress(currentPage - 1)}
              disabled={currentPage === 1}
            >
              <Ionicons name="chevron-back" size={18} color={currentPage === 1 ? "#ccc" : "#333"} />
            </TouchableOpacity>

            {renderPaginationNumbers()}

            {/* Next Arrow */}
            <TouchableOpacity
              style={[styles.pageButton, currentPage === pageNumbers.length && styles.disabledButton]}
              onPress={() => handlePagePress(currentPage + 1)}
              disabled={currentPage === pageNumbers.length}
            >
              <Ionicons name="chevron-forward" size={18} color={currentPage === pageNumbers.length ? "#ccc" : "#333"} />
            </TouchableOpacity>
          </View>
        )}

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
    paddingTop: 26,
    gap: 12,
  },

  shopText: {
    fontWeight: "700",
    flexShrink: 1, // 🔥 FIX
  },

  searchInput: {
    flex: 1,
    marginHorizontal: 8,
    fontSize: 14,
    minWidth: 0, // 🔥 FIX
    ...Platform.select({
      web: {
        outlineStyle: "none",
      },
    }),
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
    borderWidth: 1,
    borderColor: "#0A5BFF",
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

  bestDealButton: {
    marginHorizontal: 20,
    marginBottom: 16,
    backgroundColor: "#2545d0ff", // Orange/Red for hot deals
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    elevation: 3,
  },

  bestDealText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 16,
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

  productSource: {
    fontSize: 11,
    fontWeight: "700",
    marginTop: 2,
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },

  ratingText: {
    fontSize: 11,
    color: "#888",
    marginLeft: 4,
  },

  noResult: {
    width: "100%",
    textAlign: "center",
    marginTop: 20,
    color: "#999",
  },

  paginationContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 20,
    flexWrap: "wrap",
  },
  paginationLabel: {
    marginRight: 10,
    fontSize: 14,
    color: "#666",
  },
  pageButton: {
    width: 36,
    height: 36,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 18,
    backgroundColor: "#f0f0f0",
    marginHorizontal: 4,
    marginVertical: 4,
  },
  disabledButton: {
    opacity: 0.5,
  },
  activePageButton: {
    backgroundColor: "#0A5BFF",
  },
  pageText: {
    fontSize: 14,
    color: "#333",
  },
  activePageText: {
    color: "#fff",
    fontWeight: "bold",
  },
  loaderContainer: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 40,
  },
  loaderRotator: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  loaderIcon: {
    width: 40,
    height: 40,
    resizeMode: "contain",
    marginHorizontal: 10,
  },
  loaderText: {
    fontSize: 14,
    color: "#666",
    marginTop: 10,
  },
});