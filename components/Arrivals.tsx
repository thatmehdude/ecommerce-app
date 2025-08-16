import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { styles } from "../styles/styles"

export const Arrivals = () => {
  const products = [
    {
      image: require("../assets/product1.png"),
      brand: "The Marc Jacobs",
      name: "Traveler Tote",
      price: "$195.00",
    },
    {
      image: require("../assets/product2.png"),
      brand: "Axel Arigato",
      name: "Clean 90 Triple Sneakers",
      price: "$245.00",
    },
  ];
  return (
    <View>
      <View style={styles.arrivalsTitle}>
        <Text style={styles.arrivalsHeader}>New Arrivals</Text>
        <TouchableOpacity>
          <Text style={styles.arrivalsViewAll}>View All</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.featContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {products.map((product, index) => (
            <View style={styles.card} key={index}>
              <Image
                source={product.image}
                style={arrivalStyles.arrivalsImage}
              />
              <View style={arrivalStyles.productDetails}>
                <Text style={arrivalStyles.brandText}>{product.brand}</Text>
                <Text style={arrivalStyles.nameText}>{product.name}</Text>
                <Text style={arrivalStyles.priceText}>{product.price}</Text>
              </View>
              <TouchableOpacity
                style={arrivalStyles.favorite}
                onPress={() => console.log("favorite pressed")}
              >
                <Text style={arrivalStyles.favoriteIcon}>🖤</Text>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}

const arrivalStyles = StyleSheet.create({
  arrivalsImage: {
    height: 170,
    width: 155,
    borderRadius: 8,
  },
  productDetails: {
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  brandText: {
    fontWeight: "600",
    fontSize: 14,
    lineHeight: 14 * 1.5,
  },
  nameText: {
    fontWeight: "400",
    fontSize: 11,
    lineHeight: 11 * 1.5,
  },
  priceText: {
    fontWeight: "600",
    fontSize: 14,
    lineHeight: 14 * 1.5,
  },
  favorite: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "black",
    borderRadius: 10,
    width: 20,
    height: 20,
    padding: 2,
    justifyContent: "center",
    alignItems: "center"
  },
    favoriteIcon: {
    fontSize: 10,

  },
});