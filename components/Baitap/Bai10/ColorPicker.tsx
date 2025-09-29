import React, { useState } from 'react'
import { View, Text, TouchableOpacity, StyleSheet} from "react-native";

export default function ColorPicker() {
    const [red, setRed] = useState(120);
  const [green, setGreen] = useState(180);
  const [blue, setBlue] = useState(220);

  const changeColor = (color: "red" | "green" | "blue", amount: number) => {
    if (color === "red") {
      setRed((prev) => Math.min(255, Math.max(0, prev + amount)));
    } else if (color === "green") {
      setGreen((prev) => Math.min(255, Math.max(0, prev + amount)));
    } else {
      setBlue((prev) => Math.min(255, Math.max(0, prev + amount)));
    }
  };
  return (
    <View style={styles.container}>
      <View
        style={[
          styles.preview,
          { backgroundColor: `rgb(${red}, ${green}, ${blue})` },
        ]}
      >
        <Text style={styles.previewText}>
          rgb({red}, {green}, {blue})
        </Text>
      </View>

      <View style={styles.controls}>
        {renderColorControl("Red", red, () => changeColor("red", +15), () => changeColor("red", -15))}
        {renderColorControl("Green", green, () => changeColor("green", +15), () => changeColor("green", -15))}
        {renderColorControl("Blue", blue, () => changeColor("blue", +15), () => changeColor("blue", -15))}
      </View>
    </View>
  )
}

const renderColorControl = (
  label: string,
  value: number,
  onIncrease: () => void,
  onDecrease: () => void
) => (
  <View style={styles.row}>
    <Text style={styles.label}>
      {label}: {value}
    </Text>
    <View style={styles.buttons}>
      <TouchableOpacity style={[styles.btn, { backgroundColor: "#4CAF50" }]} onPress={onIncrease}>
        <Text style={styles.btnText}>+</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.btn, { backgroundColor: "#F44336" }]} onPress={onDecrease}>
        <Text style={styles.btnText}>-</Text>
      </TouchableOpacity>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    alignItems: "center",
    padding: 20,
  },
  preview: {
    width: "100%",
    height: 200,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },
  previewText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
    textShadowColor: "rgba(0,0,0,0.5)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
  },
  controls: {
    width: "100%",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    flex: 1,
    color: "#333",
  },
  buttons: {
    flexDirection: "row",
    gap: 10,
  },
  btn: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  btnText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
