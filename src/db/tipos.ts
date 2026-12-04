import type { SQLiteDatabase } from 'expo-sqlite';

export type Categoria = 'basura' | 'areas_verdes' | 'agua' | 'otro';
export const CATEGORIAS: { valor: Categoria | null; etiqueta: string; icono: string }[] = [
  { valor: null, etiqueta: 'Todas', icono: '▦' },
  { valor: 'basura', etiqueta: 'Basura', icono: '🗑️' },
  { valor: 'areas_verdes', etiqueta: 'Áreas verdes', icono: '🌳' },
  { valor: 'agua', etiqueta: 'Agua', icono: '💧' },
  { valor: 'otro', etiqueta: 'Otro', icono: '📌' },
];

type FilaReporte = {
  id: number; titulo: string; categoria: Categoria; barrio: string;
  resuelto: number; creado_en: string;
};
export type Reporte = Omit<FilaReporte, 'resuelto'> & { resuelto: boolean };
export type NuevoReporte = { titulo: string; categoria: Categoria; barrio: string };
const aReporte = (fila: FilaReporte): Reporte => ({ ...fila, resuelto: fila.resuelto === 1 });

export async function listarReportes(db: SQLiteDatabase, categoria: Categoria | null): Promise<Reporte[]> {
  // La categoría se enlaza al ? como parámetro, nunca se concatena en el SQL.
  const filas = categoria === null
    ? await db.getAllAsync<FilaReporte>('SELECT * FROM reportes ORDER BY resuelto ASC, id DESC')
    : await db.getAllAsync<FilaReporte>(
        'SELECT * FROM reportes WHERE categoria = ? ORDER BY resuelto ASC, id DESC', categoria,
      );
  return filas.map(aReporte);
}

export async function crearReporte(db: SQLiteDatabase, datos: NuevoReporte): Promise<number> {
  if (datos.titulo.trim().length < 5) throw new Error('El título debe tener al menos 5 caracteres.');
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
}
