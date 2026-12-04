# EcoReporte Cuenca · Semana 7

Proyecto de referencia Expo con dos almacenamientos locales: reportes en SQLite y perfil en AsyncStorage. La función seleccionada para la Parte A es el filtro por categoría.

## Ejecutar en Expo Go

1. Instala Node.js 22.13 o posterior y Expo Go SDK 58 en el teléfono.
2. En esta carpeta ejecuta `npm install`.
3. Ejecuta `npx expo start` y escanea el QR con Expo Go (móvil y computador en la misma red).
4. Guarda nombre y barrio en el perfil. Cambia las categorías para observar el filtro.
5. Cierra y vuelve a abrir Expo Go para comprobar que el perfil y los reportes permanecen.

La base `ecoreporte.db` se crea en el dispositivo. La primera apertura inserta tres reportes demostrativos solo si la tabla está vacía. Perfil y reportes son datos ficticios de demostración.

## Organización

- `src/db/base.ts`: crea la tabla persistente e inicia datos de demostración.
- `src/db/tipos.ts`: operaciones SQLite y filtro `WHERE categoria = ?`.
- `src/storage/perfil.ts`: lectura y escritura del perfil con AsyncStorage.
- `app/index.tsx`: pantalla de perfil y lista filtrable.
- `informe/`: informe PDF y archivo editable con recortes de la interfaz en las secciones que explican cada función.

Las capturas del informe deben tomarse en Expo Go con tu dispositivo después de ejecutar esta app; no se incluyen imágenes fabricadas como evidencia de ejecución.
