# EcoReporte Cuenca: persistencia de datos

**Integrantes:** Anthony Arévalo y Sebastian Sarmiento  
**Asignatura:** PROGRAMACION DE APLICACIONES PARA DISPOSITIVOS MOVILES  
**Fecha:** 4 de diciembre de 2026

## Parte A · Reto en el código: filtro por categoría

La app filtra los reportes por Basura, Áreas verdes, Agua u Otro. La consulta SQLite vive en `src/db/tipos.ts`: `SELECT * FROM reportes WHERE categoria = ?`. La categoría elegida se pasa como parámetro enlazado y no se concatena texto del usuario en SQL. Al cambiar el filtro, la app vuelve a consultar la tabla; SQLite conserva los registros al cerrar y abrir la aplicación (Expo, s. f.).

![Botones para filtrar reportes por categoría](captura_filtro.png)

**Fuente citada:** Expo. (s. f.). *SQLite*. Expo Documentation. https://docs.expo.dev/versions/latest/sdk/sqlite/

## Parte B · Informe de persistencia

### 1. Datos guardados en la lista de reportes

Cada reporte guarda título, categoría, barrio, estado y fecha en `ecoreporte.db` con SQLite. La tabla permite conservar los reportes y filtrarlos por categoría. La imagen muestra las tarjetas y los controles de estado de la pantalla Reportes.

![Tarjetas de reportes y controles de estado](captura_tarjetas.png)

### 2. Perfil y navegación

El perfil guarda nombre y barrio en AsyncStorage. Elegimos este almacenamiento porque son pocos valores asociados a una clave; el objeto se serializa a JSON al guardarse y se convierte de nuevo al leerlo (React Native Async Storage, s. f.). Los datos quedan en el dispositivo y no se sincronizan con un servidor en esta versión.

![Acceso a Perfil desde la navegación inferior](captura_navegacion_perfil.png)

**Fuente citada:** React Native Async Storage. (s. f.). *Usage*. https://react-native-async-storage.github.io/2.0/Usage/

### 3. Guardado de un reporte, línea por línea

En el formulario se ingresan el título, la zona y la categoría; al tocar «Guardar reporte», este fragmento guarda el registro:

![Formulario para ingresar un reporte](captura_formulario.png)

```ts
const resultado = await db.runAsync(
  'INSERT INTO reportes ' +
    '(titulo, categoria, barrio, creado_en) ' +
    'VALUES (?, ?, ?, ?)',
  datos.titulo.trim(),
  datos.categoria,
  datos.barrio.trim(),
  new Date().toISOString(),
);
return resultado.lastInsertRowId;
```

1. `runAsync` ejecuta una escritura SQLite de forma asíncrona.
2. `INSERT INTO` indica la tabla `reportes` y las columnas donde se guardan los valores.
3. Los signos `?` reciben los parámetros en el orden de las columnas y separan los datos del texto SQL.
4. `trim()` quita espacios sobrantes; la fecha ISO registra cuándo se creó el reporte.
5. `lastInsertRowId` devuelve el identificador asignado al nuevo reporte.

### 4. Utilidad de la persistencia local en Cuenca

La persistencia permite consultar reportes de basura, agua o áreas verdes aunque falle la conexión y conservar un borrador hasta poder enviarlo. Para que el Municipio gestione una solicitud, la app tendría que sincronizarla al recuperar conexión. El GAD Municipal de Cuenca describe canales para recibir peticiones, quejas y requerimientos ciudadanos (Gobierno Autónomo Descentralizado Municipal del Cantón Cuenca, 2023).

**Fuente citada:** Gobierno Autónomo Descentralizado Municipal del Cantón Cuenca. (2023). *Rendición de cuentas 2023: Sistema de atención ciudadana* (p. 46). https://www.cuenca.gob.ec/sites/default/files/rendicioncuentas/RDC%20Municipio%202023.pdf

## Parte C · Uso de IA

**Declaración de IA:** Se usó OpenAI Codex para generar y organizar el ejemplo Expo, estructurar el informe y localizar documentación oficial. La captura de la interfaz y los requisitos fueron proporcionados por Anthony Arévalo y Sebastian Sarmiento. Ambos integrantes deben revisar y adaptar el código y el informe antes de entregar.

| N.º | Prompt que escribiste | Qué respondió la IA (resumen) | Qué verificaste o cambiaste |
|---|---|---|---|
| 1 | “Tarea Semana 7 · Persistencia de datos en EcoReporte Cuenca” (incluí requisitos y ejemplo SQLite). | Sugirió implementar el filtro con `WHERE categoria = ?` y explicar los almacenamientos. | Se eligió el filtro y se revisó que la categoría se pase como parámetro en la capa de datos. |
| 2 | “con ese codigo ... carpeta Movile ... semana7 ... ecoreporte” | Organizó la app Expo y el informe en la carpeta indicada. | Se confirmó la ruta, se añadieron los integrantes y se integraron recortes de la captura en sus secciones. |
