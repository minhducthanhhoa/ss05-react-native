import React, { useState } from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'

export default function Counter() {
    const [count, setCount] = useState(0);

    const handleIncrement = () => {
        setCount(count + 1);
    }

    const handleDecrement = () => {
        setCount(count - 1);
    }
  return (
    <View style={styles.container}>
        <Text style={styles.couterText}>{count}</Text>

        <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.button} onPress={handleDecrement}>
                <Text style={styles.buttonText}>Giảm</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={handleIncrement}>
                <Text style={styles.buttonText}>Tăng</Text>
            </TouchableOpacity>
        </View>
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        flex:1,
        backgroundColor: "#b2cbe7ff",
        width:600,
        justifyContent:"center",
        alignItems:"center",
        padding: 20,
        marginLeft: 400,
        marginRight:300,
        marginTop:100
    },
    
    couterText: {
        fontSize:160,
        fontWeight: "300",
        color: "#333",
        marginBottom: 80
    },

    buttonContainer: {
        flexDirection: "row",
        width: "60%",
        justifyContent: "space-around"
    },

    button: {
        width: 100,
        height: 100,
        borderRadius: 40,
        backgroundColor: "blue",
        justifyContent: "center",
        alignItems: "center",
    },
    
    buttonText: {
        fontSize: 36,
        color: "white",
        fontWeight: "bold"
    }
})