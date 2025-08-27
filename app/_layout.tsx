import { Stack } from 'expo-router';
import React from 'react';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Add New Book' }} />
      <Stack.Screen name="confirmation" options={{ title: 'Confirmation' }} />
    </Stack>
  );
}