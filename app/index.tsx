import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';

export default function BookFormScreen() {
  const router = useRouter(); // Use the router hook for navigation
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [isbn, setIsbn] = useState('');
  const [publishedDate, setPublishedDate] = useState('');
  const [genre, setGenre] = useState('');

  const handleSubmit = () => {
    // Navigate using router.push and pass params in the pathname
    router.push({
      pathname: '/confirmation',
      params: { title, author, isbn, publishedDate, genre },
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Title</Text>
      <TextInput style={styles.input} value={title} onChangeText={setTitle} />

      <Text style={styles.label}>Author</Text>
      <TextInput style={styles.input} value={author} onChangeText={setAuthor} />

      <Text style={styles.label}>ISBN</Text>
      <TextInput style={styles.input} value={isbn} onChangeText={setIsbn} keyboardType="numeric" />

      <Text style={styles.label}>Published Date (YYYY-MM-DD)</Text>
      <TextInput style={styles.input} value={publishedDate} onChangeText={setPublishedDate} />

      <Text style={styles.label}>Genre</Text>
      <TextInput style={styles.input} value={genre} onChangeText={setGenre} />

      <Button title="Submit" onPress={handleSubmit} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  label: { fontSize: 16, marginBottom: 5 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
  },
});