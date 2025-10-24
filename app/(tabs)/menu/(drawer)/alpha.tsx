import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

export default function Alpha() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Alpha (Tabs + Drawer)</Text>
      <Link href="/menu/beta" style={styles.link}>Go to Beta</Link>
      <Link href="/about" style={styles.link}>Go to About tab</Link>
      <Link href="/contact" style={styles.link}>Go to Contact tab</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, alignItems:'center', justifyContent:'center', gap:12, padding:20 },
  title:{ fontSize:22, fontWeight:'700' },
  link:{ fontSize:16, fontWeight:'600', color:'#007aff' },
});
