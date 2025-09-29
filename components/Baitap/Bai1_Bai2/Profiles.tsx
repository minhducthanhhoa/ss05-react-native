import React from 'react'
import {ScrollView, StyleSheet, View } from "react-native";
import BusinessCard from "./BusinessCard";

export default function Profiles() {
  return (
    <View style={styles.container}>
      <ScrollView>
        <BusinessCard
          avatarUrl="https://m.yodycdn.com/blog/avatar-anime-cho-nam-6.jpg"
          name="Nguyễn Văn A"
          jobTitle="Lập trình viên React Native"
          contactInfo={[
            "nguyenvana@example.com",
            "0123 456 789",
          ]}
        />

        <BusinessCard
          avatarUrl="https://tse4.mm.bing.net/th/id/OIP.q_0G2xndcZ98gUwwoa7DDAHaIB?w=736&h=797&rs=1&pid=ImgDetMain&o=7&rm=3"
          name="Trần Thị B"
          jobTitle="UI/UX Designer"
          contactInfo={[
            "tranthib@example.com",
            "0987 654 321",
          ]}
        />
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
});