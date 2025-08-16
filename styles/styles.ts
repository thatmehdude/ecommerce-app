import { StyleSheet, StatusBar } from "react-native";
export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingTop: StatusBar.currentHeight || 0,
  },
  menuBarContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 10,

  },
  iconContainer: {
    height: 56,
    width: 56,
    alignItems: "center",
    justifyContent: "center",
  },

  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "#eee",
    resizeMode: "cover",
  },
  hamburgerContainer: {
    width: 35,
    height: 35,
    borderRadius: 17.5,
    backgroundColor: "#333",
    justifyContent: "center",
    alignItems: "center",
    padding: 10,
  },
  longbar: {
    width: 17.14,
    height: 2,
    backgroundColor: "#f5f5f5",
    marginVertical: 2,
    borderRadius: 1,
  },
  bar1: {
    width: 10.29,
    height: 2,
    backgroundColor: "#f5f5f5",
    marginVertical: 2,
    borderRadius: 1,
    alignSelf: "flex-start",
  },
  bar2: {
    width: 10.29,
    height: 2,
    backgroundColor: "#f5f5f5",
    marginVertical: 2,
    borderRadius: 1,
    alignSelf: "flex-end",
  },
  titleContainer: {
    marginTop: 20,
  },
  titleHeader: {
    fontWeight: 700,
    fontSize: 25,
    fontFamily: "poppins",
    lineHeight: 25 * 1.6,
  },
  titleSub: {
    fontWeight: 600,
    fontSize: 20,
    fontFamily: "poppins",
    lineHeight: 20 * 1.6,
  },
  searchBarContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    // marginRight: 10,
    marginTop: 20,
  },
  searchBar: {
    height: 50,
    borderRadius: 25,
    backgroundColor: "#f0f0f0",
    paddingHorizontal: 10,
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 15,
    overflow: "hidden",
  },
  searchInput: {
    flex: 1,
    flexShrink: 1,
    minWidth: 0,
    paddingRight: 10,
    fontSize: 16,
    fontFamily: "poppins",
    color: "#333",
    paddingVertical: 0,
  },
  searchHamburger: {
    height: 50,
    width: 50,
    borderRadius: 30,
  },
  banner: {
    // marginTop: 40,
    width: "100%",
    justifyContent: "center",
    height: 160,
    overflow: "hidden"
  },
  bannerImage: {
    borderRadius: 20,
  },
  overlay: {
    padding: 10,

  },
  featuresContainer: {
    marginTop: 30,
    borderRadius: 20,
    borderWidth: 5,
    borderColor: "#333"
  },
  text: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  featContainer: {
    marginTop: 20,
    paddingVertical: 10,
  },
  scrollContent: {
    paddingHorizontal: 0,
    gap: 20,
  },
  card: {
    position: "relative",
    borderRadius: 15,
    overflow: "hidden",
  },
  image: {
    width: 260,
    height: 160,
    borderRadius: 15,
  },
  featureInfo: {
    position: "absolute",
    top: 10,
    left: 10,
  },
  featureHeader: {
    fontSize: 25,
    fontWeight: 700,
    lineHeight: 25 * 1.5,
  },
  featureSpan: {
    fontSize: 16,
    fontWeight: 400,
    lineHeight: 16 * 1.5,
  },
  featureCode: {
    color: "#666666",
    fontSize: 11,
    fontWeight: 600,
    lineHeight: 11 * 1.5,
  },
  button: {
    position: "absolute",
    bottom: 10,
    left: 10,
    backgroundColor: "black",
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 30,
    
  },
  buttonText: {
    color: "white",
    fontSize: 10,
    fontWeight: 700,
    lineHeight: 10 * 1.5,
  },
  arrivalsTitle: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },
  arrivalsHeader: {
    fontWeight: 700,
    fontSize: 18,
    lineHeight: 18 * 1.5,
  },
  arrivalsViewAll: {
    fontWeight: 600,
    fontSize: 11,
    lineHeight: 11 * 1.5,
  }
});
