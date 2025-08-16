import { Dimensions, StatusBar, StyleSheet } from "react-native";
const {height, width} = Dimensions.get("window");
export const productDetailStyles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: StatusBar.currentHeight || 0,
  },
  backgroundImage: {
    // flex: 1,
    width: width,
    height: height,
    resizeMode: "cover",
  },
  bottomHalf: {
    position: "absolute",
    bottom: 0,
    height: height / 2,
    width: "100%",
    backgroundColor: "rgba(255, 255, 255, 0.9)", // slightly transparent white
    padding: 20,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
  },
  topBar: {
    position: "absolute",
    top: StatusBar.currentHeight || 0,
    paddingVertical: 10,
    left: 20,
    right: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cartIcon: {
    justifyContent: "center",
    alignItems: "center",
    height: 40,
    width: 40,
    borderRadius: 20,
    backgroundColor: "whitesmoke",
  },
  bottomHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center", 
  },
  qtyButton: {
    height: 30,
    width: 30,
    borderRadius: 15,
    backgroundColor: "#f0f0f0",
    justifyContent: "center",
    alignItems: "center",
  },
  stockButton: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 5,
    backgroundColor: "#eeeeee",
    borderRadius: 15,
  },
  selection: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  sizeSelection: {
    marginTop: 20,
  },
  sizes: {
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    gap: 20
  },
  sizeCircle: {
    height: 40,
    width: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#888888"
  },
  description: {
    marginTop: 10,
    gap: 15,
  },
  addToCart: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  paddingVertical: 20,
},

addToCartIcon: {
  flexDirection: "row",
  alignItems: "center",
  paddingHorizontal: 16,
  paddingVertical: 10,
  borderRadius: 25,
  backgroundColor: "black",
},

addToCartText: {
  color: "white",
  fontSize: 16,
  fontWeight: "600",
  marginLeft: 8,
},

});