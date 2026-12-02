
import React from 'react';
import {
  StyleSheet,
  View,
  type ViewProps,
  useColorScheme,
} from 'react-native';

import { Colors } from '../constants/theme';

type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
};

const ThemedView = ({
  style,
  lightColor,
  darkColor,
  ...props
}: ThemedViewProps) => {

  const colorScheme = useColorScheme();

  const backgroundColor =
    colorScheme === 'dark'
      ? darkColor ?? Colors.dark.background
      : lightColor ?? Colors.light.background;

  return (
    <View
      style={[
        { backgroundColor },
        styles.card,
        style,
      ]}
      {...props}
    />
  );
};

export default ThemedView;

const styles = StyleSheet.create({
  card: {
    borderRadius: 5,
    padding: 20,
  },
});
