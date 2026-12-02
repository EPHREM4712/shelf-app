
import { StyleSheet } from 'react-native';
import React, { useContext, useState } from 'react';
import { Link } from 'expo-router';
import ThemedView from '@/components/themed-view';
import ThemeButton from '@/components/themeButton';
import ThemedText from '@/components/themed-text';
import Spacer from '@/components/spacer';
import ThemedTextInput from '@/components/themedtextinput';
import { UserContext } from '@/contexts/userContexts';


const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(UserContext) as {
    login: (email: string, password: string) => Promise<void>;
  };

  const handleSubmit = async () => {
    try {
      await login(email, password);
    } catch (error) {
      console.error('Login failed', error);
    }
    console.log('Login form submitted', email, password);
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
});


