import React, { useState } from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const colors = ["whitesmoke", "black", "lightgreen", "orange"]; // example colors

export const ColorSelector = () => {
  const [selectedColor, setSelectedColor] = useState<string | null>(null);

  return (
    <View style={styles.cylinder}>
      {colors.map((color) => (
        <TouchableOpacity
          key={color}
          style={styles.colorWrapper}
          onPress={() => setSelectedColor(color)}
          activeOpacity={0.8}
        >
          <View style={[styles.circle, { backgroundColor: color }]}>
            {selectedColor === color && (
              <Ionicons name="checkmark" size={14} color={color === "black" ? "white" : "black"} />
            )}
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  cylinder: {
    backgroundColor: "white",
    borderRadius: 30,
    paddingVertical: 8,
    paddingHorizontal: 12,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#CCCCCC"
  },
  colorWrapper: {
    marginVertical: 6,
  },
  circle: {
    height: 20,
    width: 20,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
});
