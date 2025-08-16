import { View, TouchableOpacity, TextInput } from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { styles } from "../styles/styles";
export const SearchBar = () => {
  return (
    <View style={styles.searchBarContainer}>
      <View style={styles.searchBar}>
        <FontAwesome name="search" size={20} color="#333" />
        <TextInput style={styles.searchInput} placeholder="Search..." />
      </View>

      <TouchableOpacity style={[styles.hamburgerContainer, styles.searchHamburger]}>
        <View style={[styles.bar1, {width: 14}]} />
        <View style={[styles.longbar, {width: 24}]} />
        <View style={[styles.bar2, {width: 14}]} />
      </TouchableOpacity>
    </View>
  );
}
