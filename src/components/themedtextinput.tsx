
import { TextInput, TextInputProps } from 'react-native';
import React from 'react';

const Themedtextinput = ({ style, ...props }: TextInputProps) => {
  return (
    <TextInput
      style={[
        {
          backgroundColor: '#ffffff',
          color: '#000000',
          padding: 20,
          borderRadius: 6,
          borderWidth: 1,
          borderColor: '#cccccc',
        },
        style,
      ]}
      placeholderTextColor="#888888"
      {...props}
    />
  );
};

export default Themedtextinput;
