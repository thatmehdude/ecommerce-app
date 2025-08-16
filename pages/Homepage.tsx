import { SafeAreaView, View, Text } from "react-native";
import { styles } from "../styles/styles";
import { MenuBar } from "../components/MenuBar";
import { SearchBar } from "../components/SearchBar";
import { Features } from "../components/Features";
import { Arrivals } from "../components/Arrivals";

const Title = () => {
  return (
    <View style={styles.titleContainer}>
      <Text style={styles.titleHeader}>Welcome,</Text>
      <Text style={styles.titleSub}>Our Fashions App</Text>
    </View>
  )
}

export const Homepage = () => {
  return (
    <SafeAreaView style={styles.container}>
      <MenuBar />
      <Title />
      <SearchBar />
      <Features />
      <Arrivals />
    </SafeAreaView>
  );
};