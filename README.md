# AppBiblioteca — Instrucciones rápidas

Esta es una versión mejorada de la app de biblioteca. Incluye:

- Lista de libros con datos quemados y persistencia (AsyncStorage).
- Búsqueda por título/autor/género.
- Registrar libros (con descripción y URL de portada opcional).
- Marcar como leído / eliminar libros.
- Notificaciones locales al agregar o cambiar estado.

Requisitos
- Node.js, npm
- Expo CLI

Instalación

```powershell
cd C:\JordanProyectoHibridas\AppBiblioteca
npm install
```

IMPORTANTE: se añadió `@react-native-async-storage/async-storage`. Si ya ejecutaste `npm install` antes, vuelve a correrlo.

Ejecutar

```powershell
npx expo start
```

Probar en dispositivo físico usando Expo Go para recibir notificaciones locales. En iOS puede ser necesario hacer un build nativo para notificaciones completas.

Notas
- Si no ves notificaciones en Expo Go en iOS, revisa la documentación de `expo-notifications`.
- Datos se guardan en AsyncStorage bajo la clave `@appbiblioteca:books`.
