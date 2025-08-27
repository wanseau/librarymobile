import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function ConfirmationScreen() {
  const router = useRouter(); // For the "Go Back" functionality
  const params = useLocalSearchParams(); // Hook to get the passed data

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Submission Successful!</Text>
      <Text style={styles.text}>Title: {params.title}</Text>
      <Text style={styles.text}>Author: {params.author}</Text>
      <Text style={styles.text}>ISBN: {params.isbn}</Text>
      <Text style={styles.text}>Published Date: {params.publishedDate}</Text>
      <Text style={styles.text}>Genre: {params.genre}</Text>
      <Button title="Go Back" onPress={() => router.back()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  text: { fontSize: 18, marginBottom: 10 },
});