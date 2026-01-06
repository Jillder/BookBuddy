import AsyncStorage from '@react-native-async-storage/async-storage';

const BOOKS_KEY = '@appbiblioteca:books';
const PROFILE_KEY = '@appbiblioteca:profile';

export async function saveBooks(libros) {
  try {
    await AsyncStorage.setItem(BOOKS_KEY, JSON.stringify(libros));
  } catch (e) {
    console.warn('Error guardando libros', e);
  }
}

export async function loadBooks() {
  try {
    const raw = await AsyncStorage.getItem(BOOKS_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    console.warn('Error cargando libros', e);
    return null;
  }
}

export async function saveProfile(profile) {
  try {
    await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch (e) {
    console.warn('Error saving profile', e);
  }
}

export async function loadProfile() {
  try {
    const raw = await AsyncStorage.getItem(PROFILE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    console.warn('Error loading profile', e);
    return null;
  }
}
