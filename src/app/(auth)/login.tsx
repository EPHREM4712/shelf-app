
import {  StyleSheet, Text } from 'react-native';
import React, { Activity, useState } from 'react';
import { Link } from 'expo-router';
import ThemedView from '@/components/themed-view';
import ThemeButton from '@/components/themeButton';
import ThemedText from '@/components/themed-text';
import Spacer from '@/components/spacer';
import ThemedTextInput from '@/components/themedtextinput';
import { useUser } from '../../../hooks/useUser';




const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useUser();
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
  setError(null);
  

  const cleanEmail = email.trim();

  if (!cleanEmail || !password) {
    setError('Please enter your email and password.');
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    setError('Please enter a valid email address.');
    return;
  }

  try {
    await login(cleanEmail, password);
  } catch (error) {
    setError(
      error instanceof Error
        ? error.message
        : 'Something went wrong. Please try again.'
    );
  }
};
  return (
    <ThemedView style={styles.container}>

      <Spacer />

      <ThemedText type="title" style={styles.title}>
        Login to your Account
      </ThemedText>

      <ThemedTextInput
        placeholder="Email"
        placeholderTextColor="#888888"
        style={{ width: '80%', marginBottom: 20 , borderColor: '#cccccc', borderWidth: 1, padding: 10, borderRadius: 5, }}
        keyboardType="email-address"
        onChangeText={setEmail}
        value={email}
      />
       <ThemedTextInput
        placeholder="Password"
        placeholderTextColor="#888888"
        style={{ width: '80%', marginBottom: 20 , borderColor: '#cccccc', borderWidth: 1, padding: 10, borderRadius: 5, }}
        secureTextEntry
        onChangeText={setPassword}
        value={password}
      />

      <ThemeButton title="Login" onPress={handleSubmit} />
      <ThemedText style={{ color: '#f2f2f2' }} />
      <Spacer height={100} />
      <Spacer/>
      {error && <ThemedText style={styles.error}>{error}</ThemedText>}



      <Link href="/register">
        <ThemedText style={styles.link}>
          Register Instead
        </ThemedText>
      </Link>
       

    </ThemedView>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
   
  },
  title: {
    textAlign: 'center',
    fontSize: 18,
    marginBottom: 30,
  },
  link: {
    textAlign: 'center',
    textDecorationLine: 'underline',
  },
  error: {
    color: '#b42318',
    padding: 10,
    backgroundColor: '#f5c1c8',
    borderWidth: 1,
    borderRadius: 5,
    marginHorizontal: 18

  }


});


