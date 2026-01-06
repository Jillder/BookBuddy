import React, { createContext, useState, useEffect } from 'react';
import { loadBooks, saveBooks } from './storage';

export const BooksContext = createContext();

export function BooksProvider({ children }) {
  const initialBooks = [
    // Distopía
    { titulo: '1984', autor: 'George Orwell', genero: 'Distopía', descripcion: 'Novela sobre vigilancia y control social.', cover: 'https://covers.openlibrary.org/b/id/7222246-L.jpg', leido: false },
    { titulo: 'Un mundo feliz', autor: 'Aldous Huxley', genero: 'Distopía', descripcion: 'Una sociedad futura diseñada para el placer y la estabilidad.', cover: 'https://covers.openlibrary.org/b/id/7984916-L.jpg', leido: false },
    { titulo: 'Fahrenheit 451', autor: 'Ray Bradbury', genero: 'Distopía', descripcion: 'Quema de libros y censura en una sociedad futura.', cover: 'https://covers.openlibrary.org/b/id/7984911-L.jpg', leido: false },
    { titulo: 'El cuento de la criada', autor: 'Margaret Atwood', genero: 'Distopía', descripcion: 'Un futuro teocrático y la pérdida de libertades.', cover: 'https://covers.openlibrary.org/b/id/8231990-L.jpg', leido: false },

    // Épica
    { titulo: 'La Odisea', autor: 'Homero', genero: 'Épica', descripcion: 'Poema épico antiguo sobre el viaje de Odiseo.', cover: 'https://covers.openlibrary.org/b/id/8231856-L.jpg', leido: false },
    { titulo: 'La Ilíada', autor: 'Homero', genero: 'Épica', descripcion: 'La Guerra de Troya y sus héroes.', cover: 'https://covers.openlibrary.org/b/id/8231857-L.jpg', leido: false },
    { titulo: 'Beowulf', autor: 'Anónimo', genero: 'Épica', descripcion: 'Heroísmo y monstruos en un poema antiguo.', cover: 'https://covers.openlibrary.org/b/id/8225610-L.jpg', leido: false },
    { titulo: 'La canción de Roldán', autor: 'Anónimo', genero: 'Épica', descripcion: 'Cantos heroicos medievales y caballería.', cover: 'https://via.placeholder.com/200x300.png?text=Roland', leido: false },

    // Novela
    { titulo: 'Cien años de soledad', autor: 'Gabriel García Márquez', genero: 'Novela', descripcion: 'Realismo mágico y la saga familiar en Macondo.', cover: 'https://covers.openlibrary.org/b/id/8225631-L.jpg', leido: false },
    { titulo: 'Orgullo y prejuicio', autor: 'Jane Austen', genero: 'Novela', descripcion: 'Romance y crítica social en la Inglaterra del siglo XIX.', cover: 'https://covers.openlibrary.org/b/id/8231858-L.jpg', leido: false },
    { titulo: 'Madame Bovary', autor: 'Gustave Flaubert', genero: 'Novela', descripcion: 'Retrato del hastío y sueños rotos.', cover: 'https://covers.openlibrary.org/b/id/8231860-L.jpg', leido: false },
    { titulo: 'Crimen y castigo', autor: 'Fyodor Dostoyevski', genero: 'Novela', descripcion: 'Culpa y redención tras un crimen.', cover: 'https://covers.openlibrary.org/b/id/8231862-L.jpg', leido: false },

    // Infantil
    { titulo: 'El Principito', autor: 'Antoine de Saint-Exupéry', genero: 'Infantil', descripcion: 'Un cuento poético con lecciones de vida.', cover: 'https://covers.openlibrary.org/b/id/8231994-L.jpg', leido: false },
    { titulo: 'Alicia en el país de las maravillas', autor: 'Lewis Carroll', genero: 'Infantil', descripcion: 'Aventuras de una niña en un mundo fantástico.', cover: 'https://covers.openlibrary.org/b/id/8231864-L.jpg', leido: false },
    { titulo: 'Peter Pan', autor: 'J.M. Barrie', genero: 'Infantil', descripcion: 'El niño que no quería crecer.', cover: 'https://covers.openlibrary.org/b/id/8231870-L.jpg', leido: false },
    { titulo: 'Donde viven los monstruos', autor: 'Maurice Sendak', genero: 'Infantil', descripcion: 'Un viaje imaginativo sobre un niño y sus emociones.', cover: 'https://via.placeholder.com/200x300.png?text=Monsters', leido: false },

    // Ciencia ficción
    { titulo: 'Fundación', autor: 'Isaac Asimov', genero: 'Ciencia ficción', descripcion: 'Saga que explora el futuro de la humanidad y la psicohistoria.', cover: 'https://covers.openlibrary.org/b/id/8271991-L.jpg', leido: false },
    { titulo: 'Dune', autor: 'Frank Herbert', genero: 'Ciencia ficción', descripcion: 'Política y ecología en un planeta desértico.', cover: 'https://covers.openlibrary.org/b/id/8231880-L.jpg', leido: false },
    { titulo: 'Neuromante', autor: 'William Gibson', genero: 'Ciencia ficción', descripcion: 'Cyberpunk y redes en un futuro oscuro.', cover: 'https://covers.openlibrary.org/b/id/8231882-L.jpg', leido: false },
    { titulo: 'La máquina del tiempo', autor: 'H. G. Wells', genero: 'Ciencia ficción', descripcion: 'Viaje en el tiempo y reflexiones sobre la sociedad.', cover: 'https://covers.openlibrary.org/b/id/8231884-L.jpg', leido: false },

    // Fantasía
    { titulo: 'El nombre del viento', autor: 'Patrick Rothfuss', genero: 'Fantasía', descripcion: 'La historia de un músico y mago.', cover: 'https://covers.openlibrary.org/b/id/8231851-L.jpg', leido: false },
    { titulo: 'El señor de los anillos', autor: 'J.R.R. Tolkien', genero: 'Fantasía', descripcion: 'Aventura épica en la Tierra Media.', cover: 'https://covers.openlibrary.org/b/id/8231890-L.jpg', leido: false },
    { titulo: 'Harry Potter y la piedra filosofal', autor: 'J.K. Rowling', genero: 'Fantasía', descripcion: 'El inicio de la saga del joven mago.', cover: 'https://covers.openlibrary.org/b/id/8231892-L.jpg', leido: false },
    { titulo: 'La princesa prometida', autor: 'William Goldman', genero: 'Fantasía', descripcion: 'Una historia de aventura, amor y humor.', cover: 'https://covers.openlibrary.org/b/id/8231894-L.jpg', leido: false },

    // Ciencia
    { titulo: 'Breve historia del tiempo', autor: 'Stephen Hawking', genero: 'Ciencia', descripcion: 'Una introducción a la cosmología para lectores generales.', cover: 'https://covers.openlibrary.org/b/id/8155436-L.jpg', leido: false },
    { titulo: 'El gen egoísta', autor: 'Richard Dawkins', genero: 'Ciencia', descripcion: 'Una visión evolutiva centrada en los genes.', cover: 'https://covers.openlibrary.org/b/id/8231900-L.jpg', leido: false },
    { titulo: 'Sapiens', autor: 'Yuval Noah Harari', genero: 'Ciencia', descripcion: 'Una breve historia de la humanidad.', cover: 'https://covers.openlibrary.org/b/id/8231902-L.jpg', leido: false },
    { titulo: 'Cosmos', autor: 'Carl Sagan', genero: 'Ciencia', descripcion: 'Exploración del universo y la ciencia.', cover: 'https://covers.openlibrary.org/b/id/8231904-L.jpg', leido: false },

    // Poesía
    { titulo: 'La divina comedia', autor: 'Dante Alighieri', genero: 'Poesía', descripcion: 'Viaje alegórico por el Infierno, el Purgatorio y el Paraíso.', cover: 'https://covers.openlibrary.org/b/id/8311992-L.jpg', leido: false },
    { titulo: 'Veinte poemas de amor', autor: 'Pablo Neruda', genero: 'Poesía', descripcion: 'Poemas de amor y deseo.', cover: 'https://covers.openlibrary.org/b/id/8231910-L.jpg', leido: false },
    { titulo: 'Hojas de hierba', autor: 'Walt Whitman', genero: 'Poesía', descripcion: 'Celebración del yo y la naturaleza.', cover: 'https://covers.openlibrary.org/b/id/8231912-L.jpg', leido: false },
    { titulo: 'Sonetos', autor: 'William Shakespeare', genero: 'Poesía', descripcion: 'Una colección de sonetos sobre el amor y el tiempo.', cover: 'https://covers.openlibrary.org/b/id/8231914-L.jpg', leido: false },

    // Misterio
    { titulo: 'Drácula', autor: 'Bram Stoker', genero: 'Misterio', descripcion: 'Clásico gótico de horror y misterio.', cover: 'https://covers.openlibrary.org/b/id/8281990-L.jpg', leido: false },
    { titulo: 'Asesinato en el Expreso de Oriente', autor: 'Agatha Christie', genero: 'Misterio', descripcion: 'Hercule Poirot investiga un asesinato en un tren.', cover: 'https://covers.openlibrary.org/b/id/8231920-L.jpg', leido: false },
    { titulo: 'El halcón maltés', autor: 'Dashiell Hammett', genero: 'Misterio', descripcion: 'Un clásico noir sobre una valiosa estatua.', cover: 'https://covers.openlibrary.org/b/id/8231922-L.jpg', leido: false },
    { titulo: 'La sombra del viento', autor: 'Carlos Ruiz Zafón', genero: 'Misterio', descripcion: 'Misterio literario en la Barcelona de posguerra.', cover: 'https://covers.openlibrary.org/b/id/8231924-L.jpg', leido: false },
  ];

  const [libros, setLibros] = useState(initialBooks);

  useEffect(() => {
    (async () => {
      const fromStorage = await loadBooks();
      // DEV: Fuerza restaurar los libros de ejemplo en entorno de desarrollo si hay datos viejos.
      // Cambia FORCE_RESET_IN_DEV a false si no quieres esta sobrescritura automática.
      const FORCE_RESET_IN_DEV = true;
      if (__DEV__ && FORCE_RESET_IN_DEV) {
        setLibros(initialBooks);
        await saveBooks(initialBooks);
        return;
      }

      // Si no hay libros guardados o el número es menor al inicial, se restauran los libros predeterminados
      if (!fromStorage || !Array.isArray(fromStorage) || fromStorage.length < initialBooks.length) {
        setLibros(initialBooks);
        saveBooks(initialBooks);
      } else {
        setLibros(fromStorage);
      }
    })();
  }, []);

  useEffect(() => {
    // Guarda los libros cada vez que hay cambios
    saveBooks(libros);
  }, [libros]);

  // Agregar nuevo libro
  const addLibro = (nuevo) => setLibros((prev) => [nuevo, ...prev]);

  // Restablecer libros a los predeterminados
  const resetLibros = () => setLibros(initialBooks);

  // Marcar o desmarcar como leído
  const marcarLeido = (index) => {
    setLibros((prev) => {
      const copia = [...prev];
      copia[index] = { ...copia[index], leido: !copia[index].leido };
      return copia;
    });
  };

  // Eliminar libro
  const eliminarLibro = (index) => setLibros((prev) => prev.filter((_, i) => i !== index));

  // Actualizar datos de un libro existente
  const updateBook = (index, changes) => {
    setLibros((prev) => {
      const copia = [...prev];
      if (index < 0 || index >= copia.length) return prev;
      copia[index] = { ...copia[index], ...changes };
      return copia;
    });
  };

  return (
    <BooksContext.Provider value={{ libros, addLibro, marcarLeido, eliminarLibro, resetLibros, updateBook }}>
      {children}
    </BooksContext.Provider>
  );
}
