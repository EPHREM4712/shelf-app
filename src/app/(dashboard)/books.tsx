
import { StyleSheet } from 'react-native';
import React from 'react';
import { Link } from 'expo-router';
import ThemedView from '@/components/themed-view';
import ThemedText from '@/components/themed-text';
import Spacer from '@/components/spacer';
import ThemeButton from '@/components/themeButton';

const Books = () => {
  function handleSubmit(): void {
    console.log('Register from Submiteed.');
  }

  return (
    <ThemedView style={styles.container}>

      <Spacer />

      <ThemedText type="title" style={styles.heading}>
        Add a New Book
      </ThemedText>
    <Spacer/>
      <ThemedText>Your reading list</ThemedText>

    </ThemedView>
  );
};

export default Books;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    // justifyContent: 'center',
  },
  heading: {
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 30,
  },
});
