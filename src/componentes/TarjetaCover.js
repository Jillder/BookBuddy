import React, { useState } from 'react';
import { Image, StyleSheet } from 'react-native';

export default function TarjetaCover({ imagen }) {
  const [error, setError] = useState(false);
  const source = error || !imagen ? require('../../assets/logo.png') : { uri: imagen };
  return <Image source={source} style={styles.image} onError={() => setError(true)} />;
}

const styles = StyleSheet.create({
  image: { width: 180, height: 270, borderRadius: 8, backgroundColor: '#eee' },
});
