import React, { useState } from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const COLORS = {
  liked: '#1DA1F2', 
  notLiked: '#E1E8ED', 
  textLiked: '#FFFFFF',
  textNotLiked: '#1F2937', 
};
export default function LikeButton() {
    const [isLiked, setIsLiked] = useState(false);

  const handlePress = () => {
    setIsLiked(!isLiked);
  };

  const buttonStyle = {
    backgroundColor: isLiked ? COLORS.liked : COLORS.notLiked,
  };

  const textStyle = {
    color: isLiked ? COLORS.textLiked : COLORS.textNotLiked,
  };

  const buttonText = isLiked ? 'Đã thích' : 'Thích';

  return (
     <View style={styles.container}>
      <TouchableOpacity 
        style={[styles.button, buttonStyle]} 
        onPress={handlePress}
        activeOpacity={0.8} 
      >
        <Text style={[styles.text, textStyle]}>
          {buttonText}
        </Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#F7F7F7', 
    marginTop: 300
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: 'transparent', 
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 3.84,
    elevation: 5, 
    minWidth: 120, 
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 16,
    fontWeight: '600', 
  },
});