import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>About Credo</Text>
      <Text style={styles.body}>
        Credo is a simple starter built with Expo Router. This tab shows how file-based routing
        turns files into screens automatically.
      </Text>

      <Link href="/modal" style={styles.link}>Open Modal</Link>
      <Link href="/contact" style={styles.link}>Go to Contact</Link>
      <Link href="/details" style={styles.link}>Open Details</Link>
       <Link href="/fullscreen" style={styles.link}>Full Screen</Link>
  
      {/* Drawer screens */}
      <Link href="/home" style={styles.link}>Open Drawer Home</Link>
      <Link href="/profile" style={styles.link}>Open Drawer Profile</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, gap: 12, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: '700' },
  body: { fontSize: 16, lineHeight: 22, color: '#333' },
  link: { fontSize: 16, fontWeight: '600', marginTop: 6, color: '#007aff' },
});
