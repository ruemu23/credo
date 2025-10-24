import { View, Text, Button, StyleSheet } from 'react-native';
import { router } from 'expo-router';

export default function Details() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Details (no bottom tab)</Text>
      <Button title="Back to Tabs" onPress={() => router.replace('/(tabs)')} />
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: '700' },
});
