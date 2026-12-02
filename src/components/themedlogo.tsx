import React from 'react';
import { Image, type ImageProps } from 'react-native';

const ThemedLogo = (props: ImageProps) => {
  return (
    <Image
      source={require('@/assets/images/images (1).jpg')}
      style={{ width: 150, height: 150, resizeMode: 'contain' }}
      {...props}
    />
  );
};

export default ThemedLogo;