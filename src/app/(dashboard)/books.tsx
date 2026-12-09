
import { StyleSheet, FlatList, Pressable } from 'react-native';
import { useBooks } from '../../../hooks/useBooks';
import React from 'react';
import { Link } from 'expo-router';
import ThemedView from '@/components/themed-view';
import ThemedText from '@/components/themed-text';
import Spacer from '@/components/spacer';
import ThemeButton from '@/components/themeButton';
import ThemedCard from '@/components/themedCard'
import { Colors } from '@/constants/theme';

const Books = () => {

  const { books } = useBooks()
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
    <Spacer/>  
    <FlatList
      data={books}
      keyExtractor={(item) => item.$id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <Pressable>
          <ThemedCard style={styles.card}>
            <ThemedText style={styles.title}>{item.title}</ThemedText>
            <ThemedText> writen by{item.author}</ThemedText>

          </ThemedCard>
        </Pressable>
      )}
    
    />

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
  list: {
    marginTop: 40
  },
  card: {
    width: "90%",
    marginHorizontal: "5%",
    marginVertical: 10,
    padding: 10,
    paddingLeft: 14,
    borderLeftColor: Colors.primary,
    borderLeftWidth: 4

  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },

});
