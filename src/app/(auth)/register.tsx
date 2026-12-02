import React, { useState } from 'react';
import { Keyboard, StyleSheet, Text, TouchableWithoutFeedback } from 'react-native';
import { Link } from 'expo-router';
import ThemedView from '@/components/themed-view';
import ThemedText from '@/components/themed-text';
import Spacer from '@/components/spacer';
import ThemeButton from '@/components/themeButton';
import ThemedTextInput from '@/components/themedtextinput';
import { useUser } from '../../../hooks/useUser';

const Register = () => {
   const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const {  register } = useUser();

    const handleSubmit = async () => {
       try {
             await (register as (email: string, password: string) => Promise<unknown>)(email, password)
          
           } catch (error) {
       
          
         }
    }
  
  

  return (
    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
      <ThemedView style={styles.container}>
        <Spacer />

        <ThemedText type="title" style={styles.title}>
          Register Account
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

        <ThemeButton title="Register" onPress={handleSubmit} />

        <Spacer height={100} />

        <Link href="/login">
          <ThemedText style={styles.link}>Login instead</ThemedText>
        </Link>
      </ThemedView>
    </TouchableWithoutFeedback>
  );
};

export default Register;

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
  },
});
