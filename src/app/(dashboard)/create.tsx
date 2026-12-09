
import { StyleSheet, TouchableWithoutFeedback, Keyboard } from 'react-native';
import React, { useContext, useState } from 'react';
import { useRouter } from 'expo-router';
import ThemedView from '@/components/themed-view';
import ThemedText from '@/components/themed-text';
import Spacer from '@/components/spacer';
import Themedtextinput from '@/components/themedtextinput';
import ThemeButton from '@/components/themeButton';
import { BooksContext } from '@/contexts/BooksContext';

const Create = () => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const { createBook } = useContext(BooksContext);
  const router = useRouter();

  const handleSubmit = async () => {
    if (!title.trim() || !author.trim() || !description.trim()) {
      return;
    }

    try {
      setLoading(true);

      const result = await createBook({
        title: title.trim(),
        author: author.trim(),
        description: description.trim(),
      });

      console.log('Book created successfully:', result);

      setTitle('');
      setAuthor('');
      setDescription('');

      router.replace('/books');
    } catch (error) {
      console.error('Book creation failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ThemedView style={styles.container}>
        <Spacer />

        <ThemedText type="title" style={styles.heading}>
          Add a New Book
        </ThemedText>

        <Spacer />

        <Themedtextinput
          style={styles.input}
          placeholder="Book Title"
          value={title}
          onChangeText={setTitle}
        />

        <Spacer />

        <Themedtextinput
          style={styles.input}
          placeholder="Author"
          value={author}
          onChangeText={setAuthor}
        />

        <Spacer />

        <Themedtextinput
          style={styles.multiline}
          placeholder="Book Description"
          value={description}
          onChangeText={setDescription}
          multiline={true}
        />

        <Spacer />

        <ThemeButton
          title={loading ? 'Saving...' : 'Create Book'}
          onPress={handleSubmit}
        />
      </ThemedView>
    </TouchableWithoutFeedback>
  );
};

export default Create;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heading: {
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 30,
  },
  input: {
    width: '100%',
  },
  multiline: {
    width: '100%',
    minHeight: 120,
    textAlignVertical: 'top',
  },
});
