import { ActivityIndicator, useColorScheme } from 'react-native';
import { Colors } from '../constants/theme';
import ThemedView from './themed-view';

const ThemedLoader = () => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  return (
    <ThemedView
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <ActivityIndicator size="large" color={theme.text} />
    </ThemedView>
  );
};

export default ThemedLoader;