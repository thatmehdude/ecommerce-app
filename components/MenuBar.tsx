import { TouchableOpacity, View, Image } from "react-native";
import { styles } from "../styles/styles";
export const MenuBar = () => {
  return (
    <View style={styles.menuBarContainer}>
      <TouchableOpacity style={styles.hamburgerContainer}>
        <View style={styles.bar1}/>
        <View  style={styles.longbar}/>
        <View  style={styles.bar2}/>
      </TouchableOpacity>
      <TouchableOpacity>
        <View style={styles.iconContainer}>
          <Image
            source={require("../assets/userIcon.png")}
            style={styles.avatar}
          />
        </View>
      </TouchableOpacity>
    </View>
  );
}
