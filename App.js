import React, { useEffect } from 'react';
import { Provider as PaperProvider } from 'react-native-paper';
import NavegacionPrincipal from './src/navegacion/NavegacionPrincipal';
import { initNotifications } from './src/utilidades/notificaciones';
import { BooksProvider } from './src/utilidades/BooksContextClean';

export default function App() {
  useEffect(() => {
    initNotifications();
  }, []);

  return (
    <PaperProvider>
      <BooksProvider>
        <NavegacionPrincipal />
      </BooksProvider>
    </PaperProvider>
  );
}
