import {
  Button,
  Image,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { productDetailStyles } from "../styles/productDetailStyles";
import { ProductMenuBar } from "../components/ProductMenuBar";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { ColorSelector } from "../components/ColorSelector";

const sizes = ["S", "M", "L", "XL", "XXL"];

const ProductDetail = () => {
  const [quantity, setQuantity] = useState<number>(1);
  const [selectedSize, setSelectedSize] = useState<string>("");

  return (
    <SafeAreaView style={productDetailStyles.container}>
      <Image
        source={require("../assets/woman.png")}
        style={productDetailStyles.backgroundImage}
      />
      <ProductMenuBar />
      <View style={productDetailStyles.bottomHalf}>
        <View style={productDetailStyles.bottomHeader}>
          <View>
            <Text
              style={{ fontSize: 18, fontWeight: "600", lineHeight: 18 * 2.08 }}
            >
              Roller Rabbit
            </Text>
            <Text
              style={{ fontSize: 11, fontWeight: "400", lineHeight: 11 * 2.08 }}
            >
              Vado Odelle Dress
            </Text>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              {[...Array(5)].map((_, i) => (
                <Ionicons key={i} name="star" size={16} color="#FFD700" />
              ))}
              <Text style={{ marginLeft: 6 }}>(320 Reviews)</Text>
            </View>
          </View>
          <View style={{ alignItems: "flex-end" }}>
            <View style={productDetailStyles.stockButton}>
              <TouchableOpacity
                onPress={() => setQuantity((prev) => Math.max(prev - 1, 1))}
                style={productDetailStyles.qtyButton}
              >
                <Text style={{ fontSize: 18 }}>-</Text>
              </TouchableOpacity>

              <Text style={{ marginHorizontal: 10, fontSize: 16 }}>
                {quantity}
              </Text>

              <TouchableOpacity
                onPress={() => setQuantity((prev) => prev + 1)}
                style={productDetailStyles.qtyButton}
              >
                <Text style={{ fontSize: 18 }}>+</Text>
              </TouchableOpacity>
            </View>

            <Text style={{ fontSize: 11, fontWeight: "600" }}>
              Available in stock
            </Text>
          </View>
        </View>

        <View>
          <View style={productDetailStyles.selection}>
            <View style={productDetailStyles.sizeSelection}>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "600",
                  lineHeight: 16 * 1.5,
                  marginTop: 20,
                }}
              >
                Size
              </Text>
              <View style={productDetailStyles.sizes}>
                {sizes.map((size) => (
                  <TouchableOpacity
                    key={size}
                    style={[
                      productDetailStyles.sizeCircle,
                      selectedSize === size && {
                        backgroundColor: "black",
                      },
                    ]}
                    onPress={() => setSelectedSize(size)}
                  >
                    <Text
                      style={{
                        color: selectedSize === size ? "white" : "black",
                        fontWeight: "500",
                      }}
                    >
                      {size}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            <ColorSelector />
          </View>
          <View style={productDetailStyles.description}>
            <Text
              style={{ fontWeight: 600, fontSize: 16, lineHeight: 16 * 1.5 }}
            >
              Description
            </Text>
            <Text
              style={{ fontWeight: 400, fontSize: 11, lineHeight: 11 * 1.5 }}
            >
              Get a little lift from these Sam Edelman sandals featuring ruched
              straps and leather lace-up ties, while a braided jute sole makes a
              fresh statement for summer
            </Text>
          </View>
          <View style={productDetailStyles.addToCart}>
            <View>
              <Text style={{ fontSize: 14, color: "#555" }}>Total Price</Text>
              <Text style={{ fontSize: 18, fontWeight: "600" }}>$198.00</Text>
            </View>

            <TouchableOpacity
              style={productDetailStyles.addToCartIcon}
              onPress={() => console.log("Open cart")}
            >
              <Ionicons name="bag-outline" size={20} color="white" />
              <Text style={productDetailStyles.addToCartText}>Add to cart</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default ProductDetail;
