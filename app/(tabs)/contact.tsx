import React from 'react';
import { View, Text, StyleSheet, TextInput, Button, Alert } from 'react-native';
import { Link } from 'expo-router';

export default function ContactScreen() {
  const send = () => Alert.alert('Sent', 'We got your message!');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contact Us</Text>

      <TextInput placeholder="Your name" style={styles.input} />
      <TextInput placeholder="Email" keyboardType="email-address" style={styles.input} />
      <TextInput
        placeholder="Message"
        style={[styles.input, styles.textarea]}
        multiline
        numberOfLines={4}
      />

      <Button title="Send Message" onPress={send} />

      <Link href="/about" style={styles.link}>Go to About</Link>
      <Link href="/modal" style={styles.link}>Open Modal</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff', gap: 12 },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 6 },
  input: {
    borderWidth: 1, borderColor: '#ddd', borderRadius: 10,
    paddingHorizontal: 12, paddingVertical: 10,
  },
  textarea: { height: 120, textAlignVertical: 'top' },
  link: { fontSize: 16, fontWeight: '600', marginTop: 10, color: '#007aff' },
});
