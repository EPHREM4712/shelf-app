
import { Pressable, StyleSheet, Text } from 'react-native';
import { Colors } from '../constants/theme'

type ThemeButtonProps = {
  title: string;
  onPress: () => void;
};

const ThemeButton = ({ title, onPress }: ThemeButtonProps) => {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.btn,
        pressed && styles.pressed,
      ]}
    >
      <Text style={styles.btnText}>{title}</Text>
    </Pressable>
  );
};

export default ThemeButton;

const styles = StyleSheet.create({
  btn: {
    backgroundColor: '#2563eb',
    padding: 18,
    borderRadius: 6,
    marginVertical: 10
  },
 
  pressed: {
    opacity: 0.7,
  },
  btnText: {
    color: '#ffffff',
    textAlign: 'center',
    fontWeight: '600',
  },
});
