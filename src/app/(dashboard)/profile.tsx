
import { StyleSheet } from 'react-native';
import React from 'react';
import { Link } from 'expo-router';
import ThemedView from '@/components/themed-view';
import ThemedText from '@/components/themed-text';
import Spacer from '@/components/spacer';
import ThemeButton from '@/components/themeButton';

const Profile = () => {
  function handleSubmit(): void {
    console.log('Register from Submiteed.');
  }

  return (
    <ThemedView style={styles.container}>

      <Spacer />

      <ThemedText type="title" style={styles.heading}>
        Your Email
      </ThemedText>
    <Spacer/>
    <ThemedText>Time to start reading some book...</ThemedText>
     

    </ThemedView>
  );
};

export default Profile;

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
});
