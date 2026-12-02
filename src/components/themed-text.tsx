
import React from 'react';
import { Text, type TextProps, useColorScheme } from 'react-native';
import { Colors } from '../constants/theme';

type ThemedTextProps = TextProps & {
  lightColor?: string;
  darkColor?: string;
  type?: 'default' | 'title' | 'subtitle' | 'small' | 'smallBold' | 'code' | 'link' | 'linkPrimary';
  themeColor?: keyof typeof Colors.light & keyof typeof Colors.dark;
};

const ThemedText = ({
  style,
  lightColor,
  darkColor,
  themeColor,
  type,
  ...props
}: ThemedTextProps) => {

  // Detect system theme
  const colorScheme = useColorScheme();

  const theme = Colors[colorScheme === 'dark' ? 'dark' : 'light'];
  const color = darkColor ?? lightColor ?? (themeColor ? theme[themeColor] : theme.text);

  const typeStyle =
    type === 'title'
      ? styles.title
      : type === 'subtitle'
        ? styles.subtitle
        : type === 'small'
          ? styles.small
          : type === 'smallBold'
            ? styles.smallBold
            : type === 'code'
              ? styles.code
              : type === 'link' || type === 'linkPrimary'
                ? styles.link
                : undefined;

  return (
    <Text
      style={[{ color }, typeStyle, style]}
      {...props}
    />
  );
};

export { ThemedText };
export default ThemedText;

const styles = {
  title: { fontSize: 32, fontWeight: '700' as const },
  subtitle: { fontSize: 20, fontWeight: '600' as const },
  small: { fontSize: 14 },
  smallBold: { fontSize: 14, fontWeight: '600' as const },
  code: { fontFamily: 'monospace' },
  link: { fontSize: 14, fontWeight: '600' as const },
};
