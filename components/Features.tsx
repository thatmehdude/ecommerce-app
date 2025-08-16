import { View, TouchableOpacity, ScrollView, Image, Text } from "react-native";
import { styles } from "../styles/styles";

export const Features = () => {
  const images = [
    require("../assets/features1.png"),
    require("../assets/features2.png")
  ]
  return (
    // <View style={styles.featuresContainer}>
    //   <ImageBackground
    //   source={require("./assets/features1.png")}
    //   style={styles.banner}
    //   resizeMode="cover"
    //   imageStyle={styles.bannerImage}
    // >
    //   <View style={styles.overlay}>
    //     <Text style={styles.text}>Welcome, Imperator Chisom</Text>
    //   </View>
    // </ImageBackground>
    // </View>
    <View style={styles.featContainer}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {images.map((img, index) => (
          <View style={styles.card} key={index}>
            <Image source={img} style={styles.image} />
            <View style={styles.featureInfo}>
              <Text style={styles.featureHeader}>50% Off</Text>
              <Text style={styles.featureSpan}>On everything today</Text>
              <Text style={styles.featureCode}>With code:FSCREATION</Text>
            </View>
            <TouchableOpacity style={styles.button} onPress={() => console.log("get now pressed")}>
              <Text style={styles.buttonText}>Get Now</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}