import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  TextInput,
  ScrollView,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
// import { useFonts } from "expo-font";


export default function CartScreen() {
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;
  const isLargePhone = width >= 380;
  // const [fontsLoaded] = useFonts({
  // "Raleway-Regular": require("../assets/fonts/Raleway-Regular.ttf"),
  // "Raleway-Medium": require("../assets/fonts/Raleway-Medium.ttf"),
  // "Raleway-SemiBold": require("../assets/fonts/Raleway-SemiBold.ttf"),
  // });


  const [address, setAddress] = useState(
    "26, Hansi Hostel, near Malbar Golds, KPHB Road No-5, Hyderabad"
  );

  const [editAddress, setEditAddress] = useState(false);

  const [cart, setCart] = useState([
    {
      id: 1,
      name: "iPhone 16",
      price: 69000,
      qty: 1,
      color: "Pink",
      image: require("../assets/iphone.jpg"), // ✅ CORRECT
    },
  ]);

  const updateQty = (id, type) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              qty:
                type === "inc"
                  ? item.qty + 1
                  : Math.max(1, item.qty - 1),
            }
          : item
      )
    );
  };

  const deleteFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const deleteFromWishlist = (id) => {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
  };

  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((cartItem) => cartItem.id === item.id);
      if (existing) {
        return prev.map((cartItem) =>
          cartItem.id === item.id ? { ...cartItem, qty: cartItem.qty + 1 } : cartItem
        );
      } else {
        return [...prev, { ...item, qty: 1 }];
      }
    });
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);

  const [wishlist, setWishlist] = useState([
  {
    id: 101,
    name: "Nike Shoes",
    price: 17000,
    color: "Pink",
    image: require("../assets/shoes.jpg"), // change image if needed
  },
  {
    id: 102,
    name: "Smart Watch",
    price: 17000,
    color: "Black",
    image: require("../assets/watch.jpg"),
  },
]);
// if (!fontsLoaded) {
//   return null;
// }


  return (
    <View style={[styles.container, (isTablet || isLargePhone) && { paddingTop: 44 }]}>
      {/* HEADER */}
      <View style={styles.headerRow}>
        <Text style={[styles.header, (isTablet || isLargePhone) && { fontSize: 30 }]}>Cart</Text>
        <View style={styles.countBadge}>
          <Text style={styles.countText}>{totalQty}</Text>
        </View>
      </View>

      {/* ADDRESS */}
      <View style={styles.addressBox}>
        <View style={{ flex: 1 }}>
          <Text style={styles.addressTitle}>Shipping Address</Text>

          {editAddress ? (
            <TextInput
              value={address}
              onChangeText={setAddress}
              style={styles.addressInput}
              multiline
            />
          ) : (
            <Text style={styles.addressText}>{address}</Text>
          )}
        </View>

        <TouchableOpacity onPress={() => setEditAddress(!editAddress)}>
          <Ionicons name="pencil" size={20} color="#2563EB" />
        </TouchableOpacity>
      </View>

      {/* CART ITEMS */}
      <ScrollView
        style={{ flex: 1 }}
        horizontal={false}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        overScrollMode="never"
        bounces={false}
        contentContainerStyle={{ paddingBottom: 30 }}
      >
        {cart.length === 0 ? (
          /* EMPTY CART STATE */
          <View style={styles.emptyCartWrapper}>
            <View style={styles.emptyCartCircle}>
              <Image
                source={require("../assets/empty-cart.png")} // 👈 your logo/icon
                style={styles.emptyCartIcon}
              />
            </View>
          </View>
        ) : (
          /* CART ITEMS */
          cart.map((item) => (
            <View key={item.id} style={styles.card}>
              {/* IMAGE + DELETE */}
              <View style={styles.imageWrapper}>
                <Image source={item.image} style={styles.productImage} />

                <TouchableOpacity
                  style={styles.trashIcon}
                  onPress={() => deleteFromCart(item.id)}
                >
                  <Ionicons name="trash-outline" size={18} color="#FF4D4F" />
                </TouchableOpacity>
              </View>

              {/* PRODUCT DETAILS */}
              <View style={styles.productDetails}>
                <Text style={styles.productName}>{item.name}</Text>

                <View style={styles.tagRow}>
                  <View style={styles.tag}>
                    <Text style={styles.tagText}>{item.color}</Text>
                  </View>
                </View>

                <Text style={styles.price}>
                  ₹{item.price.toLocaleString()}
                </Text>
              </View>

              {/* QTY CONTROLS */}
              <View style={styles.qtyContainer}>
                <TouchableOpacity
                  style={styles.circleBtn}
                  onPress={() => updateQty(item.id, "dec")}
                >
                  <Text style={styles.circleText}>−</Text>
                </TouchableOpacity>

                <View style={styles.qtyBox}>
                  <Text style={styles.qtyText}>{item.qty}</Text>
                </View>

                <TouchableOpacity
                  style={styles.circleBtn}
                  onPress={() => updateQty(item.id, "inc")}
                >
                  <Text style={styles.circleText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}

        {/* WISHLIST ALWAYS SHOWN */}
        <Text style={styles.wishlistTitle}>From Your Wishlist</Text>

        {wishlist.map((item) => (
          <View key={item.id} style={styles.card}>
            <View style={styles.imageWrapper}>
              <Image source={item.image} style={styles.productImage} />

              <TouchableOpacity
                style={styles.trashIcon}
                onPress={() => deleteFromWishlist(item.id)}
              >
                <Ionicons name="trash-outline" size={18} color="#FF4D4F" />
              </TouchableOpacity>
            </View>

            <View style={styles.productDetails}>
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.productColor}>{item.color}</Text>
              <Text style={styles.price}>₹{item.price}</Text>
            </View>

            <TouchableOpacity
              style={styles.bagIcon}
              onPress={() => addToCart(item)}
            >
              <Image
                source={require("../assets/Add.png")}
                style={styles.addIcon}
              />
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>


      {/* FOOTER */}
<View style={styles.footer}>
  <Text style={styles.totalText}>Total ₹{cart.length === 0 ? "0.00" : total}</Text>

  <TouchableOpacity style={styles.checkoutBtn}>
    <Text style={styles.checkoutText}>Checkout</Text>
  </TouchableOpacity>
</View>


      {/* BOTTOM NAVIGATION */}



{/* HOME INDICATOR */}
{/* <View style={styles.homeIndicator} /> */}


    </View>

    
    
  );
  
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    padding: 28,
    paddingBottom: 170, // ✔ footer + bottom bar safe
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    gap: 10,
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    fontFamily: "Raleway-SemiBold",
  },
  countBadge: {
    backgroundColor: "#E9EEFF",
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: "center",
    alignItems: "center",
  },
  countText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#000",
  },
  addressBox: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  addressTitle: {
    fontWeight: "bold",
    marginBottom: 4,
    fontFamily: "Raleway-SemiBold",
  },
  addressText: {
    fontFamily: "Raleway-Regular",
    color: "#555",
  },
  addressInput: {
    borderBottomWidth: 1,
    borderColor: "#ccc",
    paddingVertical: 4,
    fontFamily: "Raleway-Regular",
  },
  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  qtyBtn: {
    backgroundColor: "#E5E7EB",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  qtyText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  qty: {
    marginHorizontal: 10,
    fontSize: 16,
  },
 footer: {
  position: "absolute",
  bottom: 9, // sits above bottom bar
  left: 0,
  right: 0,

  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  paddingHorizontal: 16,
  height: 60,

  backgroundColor: "#fff",
  borderTopWidth: 1,
  borderColor: "#E5E7EB",
},

  totalText: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  checkoutBtn: {
  backgroundColor: "#2563EB",
  paddingVertical: 12,
  paddingHorizontal: 28,
  borderRadius: 10,
},

  checkoutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },

// bottomNav: {
//   position: "absolute",
//   bottom: 0,
//   width: "100%",
//   height: 70,
//   backgroundColor: "#fff",
//   flexDirection: "row",
//   justifyContent: "space-around",
//   alignItems: "center",
//   borderTopWidth: 1,
//   borderColor: "#E5E7EB",
//   paddingBottom: 10,   // keeps it above system bar
// },

bottomNav: {
  position: "absolute",
  bottom: 0,
  width: "100%",
  height: 84,               // ✔ matches figma
  backgroundColor: "#fff",
  flexDirection: "row",
  justifyContent: "space-around",
  alignItems: "center",
  borderTopWidth: 1,
  borderColor: "#E5E7EB",
},


navItem: {
  alignItems: "center",
  justifyContent: "center",
},

// centerIconWrapper: {
//   width: 60,
//   height: 60,
//   borderRadius: 30,
//   backgroundColor: "#fff",
//   alignItems: "center",
//   justifyContent: "center",
//   marginBottom: 25,
//   shadowColor: "#000",
//   shadowOpacity: 0.2,
//   shadowOffset: { width: 0, height: 3 },
//   shadowRadius: 5,
//   elevation: 5,
// },

dot: {
  position: "absolute",
  top: 6,
  right: 10,
  width: 10,
  height: 10,
  borderRadius: 5,
  backgroundColor: "#0B5CFF",
},

homeIndicator: {
  position: "absolute",
  bottom: 8,
  alignSelf: "center",
  width: 120,
  height: 5,
  borderRadius: 3,
  backgroundColor: "#000",
},
customIcon: {
  width: 32,
  height: 32,
  borderRadius: 10,
  borderWidth: 3,
  borderColor: "#0B5CFF",
  justifyContent: "center",
  alignItems: "center",
},

line: {
  width: 18,
  height: 3,
  backgroundColor: "#0B5CFF",
  borderRadius: 2,
  marginVertical: 3,
},

card: {
  flexDirection: "row",
  alignItems: "center",
  backgroundColor: "#fff",
  borderRadius: 14,
  padding: 12,
  marginBottom: 14,

  // soft shadow instead of border
  shadowColor: "#000",
  shadowOpacity: 0.08,
  shadowOffset: { width: 0, height: 3 },
  shadowRadius: 6,
  elevation: 3,
},


imageWrapper: {
  position: "relative",
  marginRight: 12,
},

productImage: {
  width: 70,
  height: 70,
  borderRadius: 10,
},

trashIcon: {
  position: "absolute",
  bottom: -6,
  left: -6,
  backgroundColor: "#fff",
  borderRadius: 20,
  padding: 6,
  elevation: 4,
},

productDetails: {
  flex: 1,
},

productName: {
  fontSize: 16,
  fontWeight: "700",
},

productColor: {
  fontSize: 14,
  color: "#555",
  marginVertical: 2,
},

price: {
  fontSize: 16,
  fontWeight: "700",
  marginTop: 4,
},

qtyContainer: {
  flexDirection: "row",
  alignItems: "center",
  gap: 10,
},

circleBtn: {
  width: 28,          // ⬅ reduced
  height: 28,         // ⬅ reduced
  borderRadius: 14,   // half of width/height
  borderWidth: 2,
  borderColor: "#0B5CFF",
  justifyContent: "center",
  alignItems: "center",
},

circleText: {
  fontSize: 16,       // ⬅ slightly smaller
  fontWeight: "bold",
  color: "#0B5CFF",
},


qtyBox: {
  width: 40,
  height: 36,
  backgroundColor: "#E9EEFF",
  borderRadius: 10,
  justifyContent: "center",
  alignItems: "center",
},

qtyText: {
  fontSize: 16,
  fontWeight: "bold",
},
wishlistTitle: {
  fontSize: 20,
  fontWeight: "700",
  marginTop: 24,
  marginBottom: 12,
},

// bagIcon: {
//   width: 45,
//   height: 45,
//   borderRadius: 22,
//   backgroundColor: "#E9EEFF",
//   justifyContent: "center",
//   alignItems: "center",
// },
addIcon: {
  width: 29,
  height: 25,
  opacity: 1,
  resizeMode: "contain",
},

bagIcon: {
  justifyContent: "center",
  alignItems: "center",
},

addText: {
  fontSize: 12,
  fontWeight: "600",
  color: "#0B5CFF",
  marginTop: 2,
},

navIcon: {
  width: 26,
  height: 26,
  resizeMode: "contain",
},
iconWrapper: {
  width: 44,
  height: 44,
  justifyContent: "center",
  alignItems: "center",
  position: "relative",
},

frameIcon: {
  width: 44,
  height: 44,
  resizeMode: "contain",
  zIndex: 1,
},

pathIcon: {
  position: "absolute",
  width: 18,
  height: 18,
  resizeMode: "contain",
  zIndex: 2,

  // Perfect centering
  top: "50%",
  left: "50%",
  transform: [
    { translateX: -9 },
    { translateY: -9 },
  ],
},

// iconWrapper: {
//   width: 44,
//   height: 44,
//   borderRadius: 22,
//   justifyContent: "center",
//   alignItems: "center",
// },

// navItem: {
//   flex: 1,
//   alignItems: "center",
//   justifyContent: "center",
// },
activeIconWrapper: {
  width: 44,
  height: 44,
  borderRadius: 22,
  // backgroundColor: "rgba(11, 92, 255, 0.15)", // soft blue glow
  justifyContent: "center",
  alignItems: "center",
},
tagRow: {
  flexDirection: "row",
  alignItems: "center",
  marginTop: 6,
  gap: 8,
},

tag: {
  backgroundColor: "#F1F3F5",  // light gray
  paddingHorizontal: 10,
  paddingVertical: 4,
  borderRadius: 8,
},

tagText: {
  fontSize: 13,
  color: "#333",
  fontWeight: "500",
},

emptyCartWrapper: {
  alignItems: "center",
  marginTop: 60, // aligns vertically like Figma
  marginBottom: 30,
},

emptyCartCircle: {
  width: 134,
  height: 134,
  borderRadius: 67,
  backgroundColor: "#FFFFFF",

  justifyContent: "center",
  alignItems: "center",

  // Figma shadow
  shadowColor: "#000",
  shadowOpacity: 0.16,
  shadowOffset: { width: 0, height: 3 },
  shadowRadius: 8,
  elevation: 6,
},

emptyCartIcon: {
  width: 58,
  height: 61,
  resizeMode: "contain",
},
});