import React, { useState } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { Card, Button, Chip } from 'react-native-paper';

const GENRE_COLORS = {
  'Novela': '#FFB74D',
  'Infantil': '#81C784',
  'Ciencia ficción': '#64B5F6',
  'Fantasía': '#BA68C8',
  'Ciencia': '#4DB6AC',
  'Poesía': '#E57373',
  'Distopía': '#90A4AE',
  'Misterio': '#A1887F',
  'Épica': '#9575CD',
};

function genreColor(genero) {
  return GENRE_COLORS[genero] || '#90CAF9';
}

export default function TarjetaLibro({ libro, onLeer, onEliminar, isCompact = false, onPress, showDetails = false }) {
  const [imgError, setImgError] = useState(false);
  const color = genreColor(libro.genero);
  const source = imgError || !libro.cover ? require('../../assets/logo.png') : { uri: libro.cover };

  return (
    <Card onPress={onPress} style={[styles.tarjeta, isCompact ? styles.compact : null, { borderLeftColor: color }]}> 
      <View style={styles.innerRow}>
        <Image
          source={source}
          style={isCompact ? styles.coverCompact : styles.cover}
          onError={() => setImgError(true)}
        />
        <View style={styles.info}>
          <Text style={styles.title} numberOfLines={1}>{libro.titulo}</Text>
            {(!isCompact || showDetails) && <Text style={styles.author}>{libro.autor}</Text>}
              {(!isCompact || showDetails) && <Text style={styles.genre}>Género: {libro.genero}</Text>}
            {(!isCompact || showDetails) && libro.descripcion ? (
            <Text numberOfLines={3} style={styles.descripcion}>{libro.descripcion}</Text>
          ) : null}
          <View style={styles.actions}>
                    <Button onPress={onLeer}>{libro.leido ? 'Marcar no leído' : 'Marcar leído'}</Button>
                    <Button onPress={onEliminar} color="#d32f2f">Eliminar</Button>
                    {libro.leido ? <Chip style={styles.chip}>Leído</Chip> : null}
          </View>
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    marginVertical: 8,
    marginHorizontal: 10,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#f7fbfc',
    borderLeftWidth: 5,
    elevation: 1,
  },
  innerRow: { flexDirection: 'row', padding: 10, alignItems: 'center' },
  cover: { width: 60, height: 90, borderRadius: 6, backgroundColor: '#eee' },
  coverCompact: { width: 80, height: 110, borderRadius: 6, backgroundColor: '#eee' },
  compact: { width: 300 },
  info: { flex: 1, marginLeft: 12, justifyContent: 'center' },
  title: { fontSize: 15, fontWeight: '700' },
  author: { color: '#666', marginTop: 2, fontSize: 13 },
  genre: { color: '#777', marginTop: 4, fontSize: 12 },
  descripcion: { color: '#333', marginTop: 6, fontSize: 13 },
  actions: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start', marginTop: 8, flexWrap: 'wrap' },
  actionButton: { marginRight: 8, paddingHorizontal: 4 },
  chip: { marginLeft: 8 },
});
