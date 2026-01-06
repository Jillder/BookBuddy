import React, { useState, useContext } from 'react';
import { View, StyleSheet, Alert, ScrollView, Image, Linking } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Appbar, Button, Text, TextInput, Card, HelperText, Chip, Snackbar } from 'react-native-paper';
import { vibrar } from '../utilidades/vibracion';
import { enviarNotificacion } from '../utilidades/notificaciones';
import { BooksContext } from '../utilidades/BooksContextClean';

export default function RegistrarLibro() {
  const [titulo, setTitulo] = useState('');
  const [autor, setAutor] = useState('');
  const [genero, setGenero] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [cover, setCover] = useState('');
  const [imgError, setImgError] = useState(false);
  const [attempted, setAttempted] = useState(false);
  const [snackVisible, setSnackVisible] = useState(false);
  const { addLibro } = useContext(BooksContext);

  const sugerenciasGenero = ['Fantasía', 'Ciencia Ficción', 'Novela', 'Misterio', 'Poesía', 'Infantil', 'Distopía', 'Ciencia', 'Épico'];

  const registrar = () => {
    setAttempted(true);
    if (!titulo || !autor || !genero) {
      Alert.alert('Error', 'Por favor completa los campos: título, autor y género');
      return;
    }
    vibrar();
    const nuevo = { titulo, autor, genero, descripcion, cover, leido: false };
    addLibro(nuevo);
    enviarNotificacion('Libro agregado', `Has agregado "${titulo}"`);
    setSnackVisible(true);
    setTitulo(''); 
    setAutor(''); 
    setGenero(''); 
    setDescripcion(''); 
    setCover(''); 
    setImgError(false);
  };

  const elegirDeGaleria = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      console.warn('Permiso de galería:', status);
      if (status !== 'granted') {
        Alert.alert('Permisos', 'Se requiere permiso para acceder a la galería.', [
          { text: 'Cancelar', style: 'cancel' },
          { text: 'Abrir ajustes', onPress: () => Linking.openSettings() },
        ]);
        return;
      }

      const tipoImagenes = (ImagePicker.MediaType && ImagePicker.MediaType.Images)
        || (ImagePicker.MediaTypeOptions && ImagePicker.MediaTypeOptions.Images)
        || ImagePicker.MediaTypeImages
        || 'Images';

      const res = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: tipoImagenes,
        quality: 0.8,
        allowsEditing: true,
      });

      if (!res.cancelled) setCover(res.uri);
    } catch (err) {
      console.warn('Error al elegir imagen:', err);
      Alert.alert('Error', 'No se pudo acceder a la galería. ' + (err.message || ''));
    }
  };

  const tomarFoto = async () => {
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      console.warn('Permiso de cámara:', status);
      if (status !== 'granted') {
        Alert.alert('Permisos', 'Se requiere permiso para acceder a la cámara.', [
          { text: 'Cancelar', style: 'cancel' },
          { text: 'Abrir ajustes', onPress: () => Linking.openSettings() },
        ]);
        return;
      }

      const tipoImagenes = (ImagePicker.MediaType && ImagePicker.MediaType.Images)
        || (ImagePicker.MediaTypeOptions && ImagePicker.MediaTypeOptions.Images)
        || ImagePicker.MediaTypeImages
        || 'Images';

      const res = await ImagePicker.launchCameraAsync({
        mediaTypes: tipoImagenes,
        quality: 0.8,
        allowsEditing: true,
      });

      if (!res.cancelled) setCover(res.uri);
    } catch (err) {
      console.warn('Error al tomar foto:', err);
      Alert.alert('Error', 'No se pudo abrir la cámara. ' + (err.message || ''));
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.contenedor}>
      <Appbar.Header elevated style={{ backgroundColor: '#0066cc' }}>
        <Appbar.Content title="Agregar libro" />
      </Appbar.Header>

      <Card style={styles.card} elevation={4}>
        <Card.Content>
          <Text style={styles.titulo}>Detalles del libro</Text>

          <TextInput
            label="Título"
            mode="outlined"
            value={titulo}
            onChangeText={setTitulo}
            style={styles.field}
          />
          <HelperText type="error" visible={!titulo}>Requerido</HelperText>

          <TextInput
            label="Autor"
            mode="outlined"
            value={autor}
            onChangeText={setAutor}
            style={styles.field}
          />
          <HelperText type="error" visible={!autor}>Requerido</HelperText>

          <TextInput
            label="Género"
            mode="outlined"
            value={genero}
            onChangeText={setGenero}
            style={styles.field}
          />
          <HelperText type="error" visible={!genero}>Requerido</HelperText>

          <TextInput
            label="Descripción"
            mode="outlined"
            value={descripcion}
            onChangeText={setDescripcion}
            multiline
            numberOfLines={4}
            style={[styles.field, { minHeight: 100 }]}
          />

          <TextInput
            label="URL de portada (opcional)"
            mode="outlined"
            value={cover}
            onChangeText={(text) => { setCover(text); setImgError(false); }}
            style={styles.field}
          />

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
            <Button mode="outlined" onPress={elegirDeGaleria} icon="image">Elegir de la galería</Button>
            <Button mode="outlined" onPress={tomarFoto} icon="camera">Tomar foto</Button>
          </View>

          {cover ? (
            <View style={styles.previewWrap}>
              {!imgError ? (
                <Image
                  source={{ uri: cover }}
                  style={styles.preview}
                  onError={() => setImgError(true)}
                />
              ) : (
                <View style={styles.previewFallback}>
                  <Text>Sin vista previa</Text>
                </View>
              )}
            </View>
          ) : null}

          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {sugerenciasGenero.map((g) => (
              <Chip
                key={g}
                selected={genero === g}
                onPress={() => setGenero(g)}
                style={{ marginRight: 8, marginTop: 8 }}
              >
                {g}
              </Chip>
            ))}
          </View>

          <Text style={{ marginTop: 8, color: '#6b7280' }}>{descripcion.length}/1000</Text>

          <Button
            mode="contained"
            onPress={registrar}
            style={styles.button}
            icon="plus"
            disabled={!titulo || !autor || !genero}
          >
            Agregar libro
          </Button>

          <Snackbar
            visible={snackVisible}
            onDismiss={() => setSnackVisible(false)}
            duration={2500}
            action={{ label: 'OK', onPress: () => setSnackVisible(false) }}
          >
            Libro agregado correctamente
          </Snackbar>
        </Card.Content>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenedor: { flexGrow: 1, padding: 0, backgroundColor: '#f7fafc' },
  card: { marginVertical: 12, marginHorizontal: 12, borderRadius: 12, overflow: 'hidden' },
  titulo: { fontSize: 20, fontWeight: '700', marginBottom: 12, textAlign: 'center', color: '#374151' },
  field: { marginBottom: 8, backgroundColor: '#fff' },
  button: { marginTop: 12, backgroundColor: '#0066cc' },
  previewWrap: { alignItems: 'center', marginVertical: 12 },
  preview: { width: 160, height: 220, borderRadius: 6, resizeMode: 'cover' },
  previewFallback: { width: 160, height: 220, borderRadius: 6, backgroundColor: '#e5e7eb', alignItems: 'center', justifyContent: 'center' },
});
