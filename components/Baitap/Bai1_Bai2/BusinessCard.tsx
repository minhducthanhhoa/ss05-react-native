import React from 'react'
import { View, Text, Image, StyleSheet } from "react-native";

type BusinessCardProps = {
  avatarUrl: string;
  name: string;
  jobTitle: string;
  contactInfo: string[];
};
export default function BusinessCard({
  avatarUrl,
  name,
  jobTitle,
  contactInfo,
}: BusinessCardProps) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: avatarUrl }} style={styles.avatar} />

      <Text style={styles.name}>{name}</Text>
      <Text style={styles.title}>{jobTitle}</Text>
      {contactInfo.map((info, index) => (
        <Text key={index} style={styles.contact}>
          {info}
        </Text>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
    margin: 15,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 15,
    borderWidth: 3,
    borderColor: "#4A90E2",
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
  },
  title: {
    fontSize: 16,
    color: "#4A90E2",
    marginVertical: 4,
  },
  contact: {
    fontSize: 14,
    color: "#666",
    marginTop: 2,
  },
});