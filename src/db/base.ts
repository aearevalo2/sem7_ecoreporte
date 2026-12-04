import type { SQLiteDatabase } from 'expo-sqlite';

export async function inicializarBase(db: SQLiteDatabase): Promise<void> {
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS reportes (
      id INTEGER PRIMARY KEY NOT NULL,
      titulo TEXT NOT NULL,
      categoria TEXT NOT NULL CHECK (categoria IN ('basura','areas_verdes','agua','otro')),
      barrio TEXT NOT NULL,
      resuelto INTEGER NOT NULL DEFAULT 0,
      creado_en TEXT NOT NULL
    );
  `);
  const total = await db.getFirstAsync<{ total: number }>('SELECT COUNT(*) AS total FROM reportes');
  if ((total?.total ?? 0) === 0) {
    // Datos demostrativos para que la lista tenga contenido al primer inicio.
    const ejemplos = [
      ['Contenedor desbordado junto al parque', 'basura', 'El Vergel'],
      ['Fuga de agua en la acera', 'agua', 'Totoracocha'],
      ['Árbol caído en la vereda', 'areas_verdes', 'Yanuncay'],
    ];
    for (const [titulo, categoria, barrio] of ejemplos) {
      await db.runAsync(
        'INSERT INTO reportes (titulo, categoria, barrio, creado_en) VALUES (?, ?, ?, ?)',
        titulo, categoria, barrio, new Date().toISOString(),
      );
    }
  }
}
