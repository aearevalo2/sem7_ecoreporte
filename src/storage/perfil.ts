import AsyncStorage from '@react-native-async-storage/async-storage';

export type Perfil = { nombre: string; barrio: string };
const CLAVE_PERFIL = '@ecoreporte/perfil';

export async function guardarPerfil(perfil: Perfil): Promise<void> {
  // AsyncStorage guarda texto; JSON serializa los dos campos del perfil.
  await AsyncStorage.setItem(CLAVE_PERFIL, JSON.stringify(perfil));
}

export async function leerPerfil(): Promise<Perfil | null> {
  const json = await AsyncStorage.getItem(CLAVE_PERFIL);
  return json ? (JSON.parse(json) as Perfil) : null;
}
