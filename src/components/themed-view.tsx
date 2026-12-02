
import React from 'react';
import { View, useColorScheme } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type ThemedViewProps = React.ComponentProps<typeof View> & {
  lightColor?: string;
  darkColor?: string;
  safeArea?: boolean;
};

const ThemedView = ({
  style,
  lightColor,
  darkColor,
  safeArea = false,
  ...props
}: ThemedViewProps) => {
  const colorScheme = useColorScheme();
  const inserts = useSafeAreaInsets();

  const backgroundColor =
    lightColor ??
    (colorScheme === 'dark'
      ? darkColor ?? '#151718'
      : '#fff');

  if (!safeArea) {
    return (
      <View
        style={[{ backgroundColor }, style]}
        {...props}
      />
    );
  }

  return (
    <View
      style={[{ backgroundColor, flex: 1,
        paddingTop: inserts.top,
        paddingBottom: inserts.bottom
       
       },
        
        style]}
      {...props}
    />
  );
};

export { ThemedView };
export default ThemedView;

