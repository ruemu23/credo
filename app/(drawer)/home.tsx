import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Link, router } from 'expo-router';

export default function DrawerHome() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Drawer Home</Text>

      {/* Declarative navigation */}
      <Link href="/about" asChild>
        <TouchableOpacity style={styles.btn}>
          <Text style={styles.btnText}>Go to About (Tab)</Text>
        </TouchableOpacity>
      </Link>

      <Link href="/contact" asChild>
        <TouchableOpacity style={styles.btn}>
          <Text style={styles.btnText}>Go to Contact (Tab)</Text>
        </TouchableOpacity>
      </Link>

      {/* Programmatic alternative */}
      {/* <TouchableOpacity onPress={() => router.push('/about')} style={styles.btn}>
        <Text style={styles.btnText}>Go to About (push)</Text>
      </TouchableOpacity> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  title: { fontSize: 22, fontWeight: '700' },
  btn: { borderWidth: 1, borderColor: '#ddd', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 10 },
  btnText: { fontSize: 16, fontWeight: '600' },
});
