
import React from 'react';
import { StyleSheet, Text } from 'react-native';
import {Link} from 'expo-router'
import { ThemedView } from '@/components/themed-view';
import ThemedLogo from '@/components/themedlogo';
import Spacer from '@/components/spacer';
import ThemedText from '@/components/themed-text';

function Home() {
  return (
    <ThemedView style={styles.container}>
      
      <ThemedLogo  />
      <Spacer height={10}/>

      <ThemedText style={styles.title} type="title">
        The Number 1
        </ThemedText>

      <ThemedText style={{ marginTop: 10, marginBottom: 30 }}>
        Reading List App
      </ThemedText>
      <Link href="/login" style={styles.link}> 
      <ThemedText>Login page </ThemedText>
      </Link>
      <Link href="/register" style={styles.link}>
      <ThemedText>Register Page </ThemedText>
       </Link>
       <Link href="/profile" style={styles.link}>
      <ThemedText>profile Page </ThemedText>
       </Link>


    </ThemedView>
  );
}

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontWeight: 'bold',
    fontSize: 18,
  },
  img: {
    width: 150,
    height: 150,
    marginVertical: 20,
    resizeMode: 'contain',
  },
   link: {
    marginVertical: 10,
    borderBottomWidth: 1
  }
  
});
