import React, { useState } from 'react'
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function Calculator() {
    const [display, setDisplay] = useState(""); 
  const [result, setResult] = useState<string | null>(null); 


  const handlePress = (value:string) => {
    if (value === "C") {
      setDisplay("");
      setResult(null);
    } else if (value === "=") {
      try {
        const evalResult = eval(display);
        setResult(evalResult);
      } catch (error) {
        setResult("Error");
      }
    } else {
      setDisplay(display + value);
    }
  };

  const buttons = [
    ["7", "8", "9", "/"],
    ["4", "5", "6", "*"],
    ["1", "2", "3", "-"],
    ["0", "C", "=", "+"],
  ];
  return (
    <View style={styles.container}>
      <View style={styles.displayContainer}>
        <Text style={styles.displayText}>{display || "0"}</Text>
        {result !== null && <Text style={styles.resultText}>= {result}</Text>}
      </View>

      <View style={styles.buttonsContainer}>
        {buttons.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map((btn) => (
              <TouchableOpacity
                key={btn}
                style={[
                  styles.button,
                  btn === "=" ? styles.equalButton : null,
                  btn === "C" ? styles.clearButton : null,
                ]}
                onPress={() => handlePress(btn)}
              >
                <Text style={styles.buttonText}>{btn}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1c1c1c",
    justifyContent: "flex-end",
    padding: 16,
  },
  displayContainer: {
    marginBottom: 20,
    padding: 20,
    backgroundColor: "#333",
    borderRadius: 12,
  },
  displayText: {
    fontSize: 36,
    color: "#fff",
    textAlign: "right",
  },
  resultText: {
    fontSize: 28,
    color: "#00e676",
    textAlign: "right",
    marginTop: 10,
  },
  buttonsContainer: {
    marginBottom: 30,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  button: {
    flex: 1,
    marginHorizontal: 5,
    backgroundColor: "#444",
    borderRadius: 12,
    paddingVertical: 20,
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
  },
  buttonText: {
    fontSize: 24,
    color: "#fff",
    fontWeight: "600",
  },
  equalButton: {
    backgroundColor: "#ff9500",
  },
  clearButton: {
    backgroundColor: "#e53935",
  },
});