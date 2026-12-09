
import { StyleSheet } from 'react-native';
import React from 'react';
import { useUser } from '../../../hooks/useUser';
import ThemedView from '@/components/themed-view';
import ThemedText from '@/components/themed-text';
import Spacer from '@/components/spacer';
import ThemeButton from '@/components/themeButton';

const Profile = () => {
  const { user, logout } = useUser();

  return (
    <ThemedView style={styles.container}>
      <Spacer />

      <ThemedText type="title" style={styles.heading}>
        {user?.email ?? 'No email available'}
      </ThemedText>

      <Spacer />

      <ThemedText>
        Time to start reading some books...
      </ThemedText>

      <Spacer />

      <ThemeButton onPress={logout} title="Logout" />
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
