import React, { useContext, useEffect, useState } from 'react';
import { View, StyleSheet, Alert, TextInput as RNTextInput, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { Appbar, Card, Avatar, Button, Text, ProgressBar, Divider, TextInput, Snackbar } from 'react-native-paper';
import { FlatList } from 'react-native';
import { BooksContext } from '../utilidades/BooksContextClean';
import TarjetaLibro from '../componentes/TarjetaLibro';
import { loadProfile, saveProfile } from '../utilidades/storage';

export default function Perfil() {
  const { libros, resetLibros, marcarLeido, eliminarLibro } = useContext(BooksContext);
  const [displayName, setDisplayName] = useState('Reader');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [editing, setEditing] = useState(false);
  const [snackVisible, setSnackVisible] = useState(false);

  const totalLibros = libros.length;
  const leidos = libros.filter((b) => b.leido).length;
  const pendientes = totalLibros - leidos;
  const progreso = totalLibros === 0 ? 0 : leidos / totalLibros;

  const confirmarReset = () => {
    Alert.alert('Reiniciar biblioteca', '¿Deseas restablecer la biblioteca a los libros de ejemplo?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Restablecer', style: 'destructive', onPress: () => resetLibros() },
    ]);
  };

  const recientes = libros.slice(0, 3);

  const handleMarcar = (book) => {
    const idx = libros.indexOf(book);
    if (idx === -1) return;
    marcarLeido(idx);
  };

  const handleEliminar = (book) => {
    const idx = libros.indexOf(book);
    if (idx === -1) return;
    eliminarLibro(idx);
  };

  useEffect(() => {
    (async () => {
      const profile = await loadProfile();
      if (profile) {
        if (profile.displayName) setDisplayName(profile.displayName);
        if (profile.avatarUrl) setAvatarUrl(profile.avatarUrl);
      }
    })();
  }, []);

  const pickAvatar = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      console.warn('pickAvatar permission status:', status);
      if (status !== 'granted') {
        console.warn('pickAvatar permission denied.');
        Alert.alert('Permisos', 'Permiso para acceder a la galería requerido.', [
          { text: 'Cancelar', style: 'cancel' },
          { text: 'Abrir ajustes', onPress: () => Linking.openSettings() },
        ]);
        return;
      }
      const mediaTypeImages = (ImagePicker.MediaType && ImagePicker.MediaType.Images)
        || (ImagePicker.MediaTypeOptions && ImagePicker.MediaTypeOptions.Images)
        || ImagePicker.MediaTypeImages
        || 'Images';
      console.warn('pickAvatar using mediaTypes:', !!mediaTypeImages);
      const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: mediaTypeImages, quality: 0.8, allowsEditing: true });
      if (!res.cancelled) setAvatarUrl(res.uri);
    } catch (err) {
      console.warn('pickAvatar error:', err);
      Alert.alert('Error', 'No se pudo acceder a la galería. ' + (err.message || ''));
    }
  };

  const takeAvatarPhoto = async () => {
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      console.warn('takeAvatarPhoto permission status:', status);
      if (status !== 'granted') {
        console.warn('takeAvatarPhoto permission denied.');
        Alert.alert('Permisos', 'Permiso para acceder a la cámara requerido.', [
          { text: 'Cancelar', style: 'cancel' },
          { text: 'Abrir ajustes', onPress: () => Linking.openSettings() },
        ]);
        return;
      }
      const mediaTypeImages = (ImagePicker.MediaType && ImagePicker.MediaType.Images)
        || (ImagePicker.MediaTypeOptions && ImagePicker.MediaTypeOptions.Images)
        || ImagePicker.MediaTypeImages
        || 'Images';
      console.warn('takeAvatarPhoto using mediaTypes:', !!mediaTypeImages);
      const res = await ImagePicker.launchCameraAsync({ mediaTypes: mediaTypeImages, quality: 0.8, allowsEditing: true });
      if (!res.cancelled) setAvatarUrl(res.uri);
    } catch (err) {
      console.warn('takeAvatarPhoto error:', err);
      Alert.alert('Error', 'No se pudo abrir la cámara. ' + (err.message || ''));
    }
  };

  const saveProfileHandler = async () => {
    await saveProfile({ displayName, avatarUrl });
    setEditing(false);
    setSnackVisible(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Appbar.Header style={styles.header}>
        <Appbar.Content title="Perfil" subtitle="Tus estadísticas de lectura" />
      </Appbar.Header>

      <Card style={styles.card} elevation={4}>
        <Card.Content style={styles.cardContent}>
          {avatarUrl ? (
            <Avatar.Image size={80} source={{ uri: avatarUrl }} />
          ) : (
            <Avatar.Text size={80} label={String(displayName).charAt(0).toUpperCase()} style={{ backgroundColor: '#0066cc' }} />
          )}
          <View style={styles.info}>
            {!editing ? (
              <>
                <Text variant="titleLarge" style={styles.name}>{displayName}</Text>
                <Text style={styles.sub}>Libros: {totalLibros} • Leídos: {leidos}</Text>
                <Text style={[styles.sub, { marginTop: 4 }]}>Tiempo total de lectura: {libros.reduce((s, b) => s + (b.readingMinutes || 0), 0)} min</Text>
              </>
            ) : (
              <>
                <TextInput label="Nombre" value={displayName} onChangeText={setDisplayName} mode="outlined" style={{ backgroundColor: '#fff' }} />
                <TextInput label="URL del avatar" value={avatarUrl} onChangeText={setAvatarUrl} mode="outlined" style={{ backgroundColor: '#fff', marginTop: 8 }} />
                <View style={{ flexDirection: 'row', gap: 8, marginTop: 8 }}>
                  <Button mode="outlined" onPress={pickAvatar} icon="image">Galería</Button>
                  <Button mode="outlined" onPress={takeAvatarPhoto} icon="camera">Cámara</Button>
                </View>
              </>
            )}
            <View style={{ marginTop: 12 }}>
              <ProgressBar progress={progreso} color="#0066cc" />
              <View style={styles.progressRow}>
                <Text>{Math.round(progreso * 100)}% leídos</Text>
                <Text>{pendientes} pendientes</Text>
              </View>
            </View>
          </View>
        </Card.Content>

        <Card.Actions style={styles.actions}>
          {!editing ? (
            <>
              <Button mode="outlined" onPress={() => Alert.alert('Exportar', 'Funcionalidad próximamente disponible')}>Exportar</Button>
              <Button mode="contained" buttonColor="#0066cc" onPress={() => setEditing(true)}>Editar perfil</Button>
            </>
          ) : (
            <>
              <Button mode="outlined" onPress={() => setEditing(false)}>Cancelar</Button>
              <Button mode="contained" buttonColor="#10b981" onPress={saveProfileHandler}>Guardar</Button>
            </>
          )}
          <Button mode="contained" buttonColor="#d32f2f" onPress={confirmarReset}>Reiniciar biblioteca</Button>
        </Card.Actions>
      </Card>

      <Text style={styles.sectionTitle}>Libros recientes</Text>
      <Divider />
      <View style={styles.recentListContainer}>
        {recientes.length === 0 ? (
          <Text style={{ margin: 12 }}>No hay libros todavía. Agrega algunos para verlos aquí.</Text>
        ) : (
          <FlatList
            data={recientes}
            keyExtractor={(item, idx) => String(idx)}
            renderItem={({ item }) => (
              <View style={{ marginBottom: 8 }}>
                <TarjetaLibro isCompact={true} showDetails={true} libro={item} onLeer={() => handleMarcar(item)} onEliminar={() => handleEliminar(item)} onPress={() => {}} />
              </View>
            )}
          />
        )}
      </View>
      <Snackbar visible={snackVisible} onDismiss={() => setSnackVisible(false)} duration={2000}>Perfil guardado</Snackbar>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f6fb' },
  header: { backgroundColor: '#fff' },
  card: { margin: 12, borderRadius: 12, paddingVertical: 8 },
  cardContent: { flexDirection: 'row', alignItems: 'center' },
  info: { marginLeft: 12, flex: 1 },
  name: { fontWeight: '700' },
  sub: { color: '#6b7280', marginTop: 4 },
  progressRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 },
  actions: { justifyContent: 'space-between', padding: 12 },
  sectionTitle: { marginLeft: 16, fontSize: 16, fontWeight: '700' },
  recentList: { marginHorizontal: 12, marginTop: 8 },
  recentListContainer: { marginHorizontal: 12, marginTop: 8, flex: 1 },
});
