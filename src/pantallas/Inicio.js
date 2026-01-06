import React, { useContext, useMemo, useState } from 'react';
import { View, Text, StyleSheet, SectionList, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Portal, Modal, Button, TextInput, Snackbar } from 'react-native-paper';
import TarjetaCover from '../componentes/TarjetaCover';
import TarjetaLibro from '../componentes/TarjetaLibro';
import { BooksContext } from '../utilidades/BooksContextClean';
import { vibrar } from '../utilidades/vibracion';
import { enviarNotificacion } from '../utilidades/notificaciones';

export default function Inicio() {
  const { libros, marcarLeido, eliminarLibro, updateBook } = useContext(BooksContext);
  const [selectedBook, setSelectedBook] = useState(null);
  const [lastPosition, setLastPosition] = useState('');
  const [minutesToAdd, setMinutesToAdd] = useState('');
  const [snackVisible, setSnackVisible] = useState(false);

  const sections = useMemo(() => {
    const map = libros.reduce((acc, b) => {
      const g = b.genero || 'No genre';
      if (!acc[g]) acc[g] = [];
      acc[g].push(b);
      return acc;
    }, {});
    return Object.keys(map)
      .sort()
      .map((k) => ({ title: k, data: map[k] }));
  }, [libros]);

  const handleMarcar = (book) => {
    const idx = libros.indexOf(book);
    if (idx === -1) return;
    vibrar();
    marcarLeido(idx);
    enviarNotificacion('Estado actualizado', `"${book.titulo}" actualizado`);
  };

  const handleEliminar = (book) => {
    const idx = libros.indexOf(book);
    if (idx === -1) return;
    vibrar();
    eliminarLibro(idx);
  };

  return (
    <SafeAreaView style={styles.contenedor}>
      <Text style={styles.titulo}>Explorar por género</Text>
      <Text style={styles.subtitle}>Descubre libros agrupados por género. Toca 'Marcar leído' para cambiar el estado.</Text>
      <SectionList
        sections={sections}
        keyExtractor={(item, index) => item.titulo + index}
        renderSectionHeader={({ section }) => (
          <View style={styles.sectionBlock}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <FlatList
              data={section.data.slice(0, 4)}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.row}
              renderItem={({ item: book }) => (
                <TarjetaLibro
                  isCompact={true}
                  showDetails={true}
                  libro={book}
                  onLeer={() => handleMarcar(book)}
                  onEliminar={() => handleEliminar(book)}
                  onPress={() => setSelectedBook(book)}
                />
              )}
            />
          </View>
        )}
        renderItem={() => null}
        stickySectionHeadersEnabled={false}
      />
      <Portal>
        <Modal visible={!!selectedBook} onDismiss={() => setSelectedBook(null)} contentContainerStyle={styles.modal}>
          {selectedBook && (
            <View>
              <Text style={styles.modalTitle}>{selectedBook.titulo}</Text>
              <Text style={styles.modalAuthor}>{selectedBook.autor}</Text>
              {selectedBook.lastPosition ? <Text style={{ marginTop: 6, color: '#555' }}>Última posición: {selectedBook.lastPosition}</Text> : null}
              <Text style={{ marginTop: 6, color: '#555' }}>Minutos leídos: {selectedBook.readingMinutes || 0} min</Text>
              {selectedBook.cover ? (
                <View style={{ alignItems: 'center', marginVertical: 12 }}>
                  <TarjetaCover imagen={selectedBook.cover} />
                </View>
              ) : null}
              <Text style={{ marginTop: 8 }}>{selectedBook.descripcion}</Text>
              <TextInput
                label="Última posición (página/sección)"
                mode="outlined"
                value={lastPosition}
                onChangeText={setLastPosition}
                style={{ marginTop: 12, backgroundColor: '#fff' }}
              />
              <TextInput
                label="Agregar minutos leídos"
                mode="outlined"
                keyboardType="numeric"
                value={minutesToAdd}
                onChangeText={setMinutesToAdd}
                style={{ marginTop: 8, backgroundColor: '#fff' }}
              />
              <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginTop: 12 }}>
                <Button onPress={() => {
                  const idx = libros.indexOf(selectedBook);
                  if (idx === -1) return;
                  const mins = parseInt(minutesToAdd, 10) || 0;
                  const changes = {};
                  if (lastPosition) changes.lastPosition = lastPosition;
                  if (mins > 0) changes.readingMinutes = (selectedBook.readingMinutes || 0) + mins;
                  if (Object.keys(changes).length > 0) updateBook(idx, changes);
                  setLastPosition(''); setMinutesToAdd('');
                  setSnackVisible(true);
                }} mode="contained">Guardar progreso</Button>
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginTop: 16 }}>
                <Button onPress={() => { handleMarcar(selectedBook); setSelectedBook(null); }} mode="contained">Marcar</Button>
                <Button onPress={() => setSelectedBook(null)} style={{ marginLeft: 8 }}>Cerrar</Button>
              </View>
            </View>
          )}
        </Modal>
      </Portal>
      <Snackbar visible={snackVisible} onDismiss={() => setSnackVisible(false)} duration={2500} action={{ label: 'OK', onPress: () => setSnackVisible(false) }}>Progreso guardado correctamente</Snackbar>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: '#eaf7f9' },
  titulo: { fontSize: 26, fontWeight: '800', marginLeft: 16, marginTop: 48, marginBottom: 10, color: '#263238' },
  subtitle: { marginLeft: 16, marginRight: 16, color: '#455A64', marginBottom: 14 },
  sectionBlock: { marginBottom: 8 },
  sectionTitle: { fontSize: 18, fontWeight: '700', paddingLeft: 16, paddingVertical: 8, color: '#37474F' },
  row: { paddingLeft: 8 },
  modal: { backgroundColor: '#fff', margin: 20, padding: 16, borderRadius: 8 },
  modalTitle: { fontSize: 20, fontWeight: '700' },
  modalAuthor: { color: '#666', marginTop: 4 },
});
