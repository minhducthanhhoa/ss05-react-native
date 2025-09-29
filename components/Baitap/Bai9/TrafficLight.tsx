import React, { useState } from 'react'
import { View, Text, TouchableOpacity, StyleSheet} from "react-native";

export default function TrafficLight() {
    const [currentLight, setCurrentLight] = useState<"red" | "yellow" | "green">("red");

    const handleNextLight = () =>{
        if(currentLight === "green"){
            setCurrentLight("yellow");
        } else if(currentLight === "yellow"){
            setCurrentLight("red");
        } else{
            setCurrentLight("green");
        }
    }
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mô Phỏng Đèn Giao Thông</Text>

      <View style={styles.lightBox}>
        <View
          style={[
            styles.light,
            { backgroundColor: currentLight === "red" ? "#FF3B30" : "#FF3B3080" },
          ]}
        />
        <View
          style={[
            styles.light,
            { backgroundColor: currentLight === "yellow" ? "#FFCC00" : "#FFCC0080" },
          ]}
        />
        <View
          style={[
            styles.light,
            { backgroundColor: currentLight === "green" ? "#34C759" : "#34C75980" },
          ]}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={handleNextLight}>
        <Text style={styles.buttonText}>Chuyển Đèn</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "black",
    marginBottom: 30,
  },
  lightBox: {
    width: 120,
    height: 320,
    backgroundColor: "#333",
    borderRadius: 20,
    paddingVertical: 20,
    justifyContent: "space-around",
    alignItems: "center",
    marginBottom: 40,
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 8,
  },
  light: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#555",
    shadowColor: "#fff",
    shadowOpacity: 0.5,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 10,
  },
  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 12,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#fff",
  },
});