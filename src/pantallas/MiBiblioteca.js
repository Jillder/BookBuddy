import React, { useContext, useMemo, useState } from 'react';
import { View, StyleSheet, Alert, SafeAreaView } from 'react-native';
import { Searchbar } from 'react-native-paper';
import TarjetaLibro from '../componentes/TarjetaLibro';
import { vibrar } from '../utilidades/vibracion';
import { enviarNotificacion } from '../utilidades/notificaciones';
import { BooksContext } from '../utilidades/BooksContextClean';
import { FlatList } from 'react-native';

export default function MiBiblioteca() {
  const { libros, marcarLeido, eliminarLibro } = useContext(BooksContext);
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return libros;
    return libros.filter((b) =>
      `${b.titulo} ${b.autor} ${b.genero}`.toLowerCase().includes(q)
    );
  }, [libros, query]);

  const onMarcar = (index) => {
    vibrar();
    marcarLeido(index);
    enviarNotificacion('Libro actualizado', `Has cambiado el estado de "${libros[index].titulo}"`);
    Alert.alert('Hecho', `Estado actualizado: "${libros[index].titulo}"`);
  };

  const onEliminar = (index) => {
    Alert.alert('Confirmar', '¿Deseas eliminar este libro?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: () => {
          vibrar();
          eliminarLibro(index);
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.contenedor}>
      <Searchbar
        placeholder="Buscar por título, autor o género"
        value={query}
        onChangeText={setQuery}
        style={styles.search}
      />
      <FlatList
        data={filtered}
        keyExtractor={(_, idx) => String(idx)}
        contentContainerStyle={{ paddingVertical: 8 }}
        renderItem={({ item, index }) => (
          <TarjetaLibro
            libro={item}
            onLeer={() => onMarcar(index)}
            onEliminar={() => onEliminar(index)}
          />
        )}
        ListEmptyComponent={() => (
          <View style={{ padding: 16 }}>
            <Searchbar disabled placeholder="No hay libros" />
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: '#f1f8e9', paddingTop: 16 },
  search: {
    marginHorizontal: 16,
    marginTop: 40,
    marginBottom: 12,
  },
});
