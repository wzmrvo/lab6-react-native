import React from "react";
import { View, Text, Image, ScrollView, StyleSheet, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const hobbies = [
  "Listening to Music",
  "Coding",
  "Sleeping",
  "Eating",
];

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1e3a8a" />

      {/* HEADER */}
      <View style={styles.header}>
        {/* Local image */}
        <Image source={require("./assets/profile.png")} style={styles.avatar} />
        <Text style={styles.name}>Daniel L. Cruza</Text>
        <Text style={styles.course}>BSIT - Cavite State University, Main Campus</Text>
      </View>

      {/* BODY (scrollable) */}
      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
        <Text style={styles.sectionTitle}>About Me</Text>
        <Text style={styles.bio}>
          Hi! I am Daniel, a BSIT student at Cavite State University - Main
          Campus. I run on caffeine and a good Spotify playlist, and my daily
          routine is simple: code, sleep, eat, repeat. I enjoy building apps
          and learning new technologies, and I am now exploring mobile
          development with React Native. My goal is to become a developer who
          builds useful applications for everyday people.
        </Text>

        <Text style={styles.sectionTitle}>Online Image</Text>
        {/* Online image: explicit width and height are required */}
        <Image
          source={{ uri: "https://reactnative.dev/img/tiny_logo.png" }}
          style={styles.onlineImage}
        />

        <Text style={styles.sectionTitle}>Hobbies</Text>
        {hobbies.map((hobby, index) => (
          <View key={index} style={styles.hobbyRow}>
            <Text style={styles.hobbyText}>• {hobby}</Text>
          </View>
        ))}

        <Text style={styles.sectionTitle}>Contact</Text>
        <View style={styles.hobbyRow}>
          <Text style={styles.hobbyText}>daniel.cruza@cvsu.edu.ph</Text>
        </View>
      </ScrollView>

      {/* FOOTER */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2026 Daniel L. Cruza</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f1f5f9",
  },
  header: {
    backgroundColor: "#1e3a8a",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 24,
    paddingHorizontal: 16,
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55, // half of width/height = circle
    borderWidth: 3,
    borderColor: "#ffffff",
    marginBottom: 12,
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#ffffff",
  },
  course: {
    fontSize: 15,
    color: "#bfdbfe",
    marginTop: 4,
    textAlign: "center",
  },
  body: {
    flex: 1,
  },
  bodyContent: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1e3a8a",
    marginTop: 16,
    marginBottom: 8,
  },
  bio: {
    fontSize: 15,
    lineHeight: 22,
    color: "#334155",
  },
  onlineImage: {
    width: 100,
    height: 100,
    borderRadius: 12,
    alignSelf: "center",
  },
  hobbyRow: {
    backgroundColor: "#ffffff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  hobbyText: {
    fontSize: 15,
    color: "#0f172a",
  },
  footer: {
    backgroundColor: "#1e3a8a",
    padding: 14,
    alignItems: "center",
  },
  footerText: {
    color: "#ffffff",
    fontSize: 13,
  },
});
