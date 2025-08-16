import { TouchableOpacity, View, Image } from "react-native";
import { Ionicons, FontAwesome } from "@expo/vector-icons";
import { productDetailStyles } from "../styles/productDetailStyles";
export const ProductMenuBar = () => {
  return (
    <View style={productDetailStyles.topBar}>
      <TouchableOpacity onPress={() => console.log("Go back")}>
        <FontAwesome
          style={[
            productDetailStyles.cartIcon,
            { backgroundColor: "black", paddingLeft: 5, paddingVertical: 4 },
          ]}
          name="arrow-left"
          size={28}
          color="white"
        />
      </TouchableOpacity>
      <TouchableOpacity
        style={productDetailStyles.cartIcon}
        onPress={() => console.log("Open cart")}
      >
        <Ionicons name="bag-outline" size={28} color="black" />
      </TouchableOpacity>
    </View>
  );
}