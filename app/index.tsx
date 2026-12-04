import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSQLiteContext } from 'expo-sqlite';
import { useFocusEffect } from 'expo-router';
import { CATEGORIAS, listarReportes, type Categoria, type Reporte } from '../src/db/tipos';
import { guardarPerfil, leerPerfil, type Perfil } from '../src/storage/perfil';

const verde = '#176B52';
export default function Inicio() {
  const db = useSQLiteContext();
  const [perfil, setPerfil] = useState<Perfil>({ nombre: '', barrio: '' });
  const [nombre, setNombre] = useState('');
  const [barrio, setBarrio] = useState('');
  const [categoria, setCategoria] = useState<Categoria | null>(null);
  const [reportes, setReportes] = useState<Reporte[]>([]);
  const [cargando, setCargando] = useState(true);

  const cargar = useCallback(async () => {
    try {
      const [lista, guardado] = await Promise.all([listarReportes(db, categoria), leerPerfil()]);
      setReportes(lista);
      if (guardado) { setPerfil(guardado); setNombre(guardado.nombre); setBarrio(guardado.barrio); }
    } catch (error) { Alert.alert('No se pudo cargar', String(error)); }
    finally { setCargando(false); }
  }, [db, categoria]);
  useEffect(() => { void cargar(); }, [cargar]);
  useFocusEffect(useCallback(() => { void cargar(); }, [cargar]));

  async function guardar() {
    if (!nombre.trim() || !barrio.trim()) { Alert.alert('Completa tu perfil', 'Escribe tu nombre y barrio.'); return; }
    const nuevo = { nombre: nombre.trim(), barrio: barrio.trim() };
    await guardarPerfil(nuevo);
    setPerfil(nuevo);
    Alert.alert('Perfil guardado', 'Se conservará al volver a abrir la app.');
  }

  return (
    <ScrollView style={s.fondo} contentContainerStyle={s.contenido}>
      <View style={s.encabezado}><Text style={s.marca}>🌿 EcoReporte</Text><Text style={s.ciudad}>CUENCA · CUIDEMOS EL BARRIO</Text></View>
      <View style={s.tarjeta}><Text style={s.seccion}>Tu perfil</Text><Text style={s.apoyo}>Tus datos se guardan en este dispositivo.</Text>
        <TextInput style={s.campo} placeholder="Nombre" value={nombre} onChangeText={setNombre} />
        <TextInput style={s.campo} placeholder="Tu barrio" value={barrio} onChangeText={setBarrio} />
        <Pressable style={s.boton} onPress={() => void guardar()}><Text style={s.botonTexto}>Guardar perfil</Text></Pressable>
        {perfil.nombre ? <Text style={s.guardado}>✓ Perfil de {perfil.nombre} · {perfil.barrio}</Text> : null}
      </View>
      <View style={s.tituloFila}><View><Text style={s.seccion}>Reportes del barrio</Text><Text style={s.apoyo}>{reportes.length} {reportes.length === 1 ? 'reporte' : 'reportes'}</Text></View><Text style={s.badge}>LOCAL</Text></View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.filtros}>
        {CATEGORIAS.map((item) => <Pressable key={item.etiqueta} onPress={() => { setCargando(true); setCategoria(item.valor); }} style={[s.filtro, categoria === item.valor && s.filtroActivo]}><Text style={[s.filtroTexto, categoria === item.valor && s.filtroTextoActivo]}>{item.icono} {item.etiqueta}</Text></Pressable>)}
      </ScrollView>
      {cargando ? <ActivityIndicator color={verde} style={{ margin: 28 }} /> : reportes.map((r) => {
        const cat = CATEGORIAS.find((c) => c.valor === r.categoria);
        return <View key={r.id} style={s.reporte}><View style={s.reporteFila}><Text style={s.reporteIcono}>{cat?.icono}</Text><Text style={s.categoria}>{cat?.etiqueta?.toUpperCase()}</Text><View style={[s.estado, r.resuelto && s.estadoListo]}><Text style={s.estadoTexto}>{r.resuelto ? 'RESUELTO' : 'PENDIENTE'}</Text></View></View><Text style={s.reporteTitulo}>{r.titulo}</Text><Text style={s.ubicacion}>⌖  {r.barrio} · Cuenca</Text></View>;
      })}
      {!cargando && reportes.length === 0 ? <View style={s.vacio}><Text style={s.vacioIcono}>🔎</Text><Text style={s.vacioTexto}>No hay reportes en esta categoría.</Text></View> : null}
      <Text style={s.pie}>Los reportes de ejemplo se guardan localmente en SQLite.</Text>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  fondo: { flex: 1, backgroundColor: '#F4F7F2' }, contenido: { padding: 22, paddingTop: 56, paddingBottom: 45 },
  encabezado: { marginBottom: 24 }, marca: { color: verde, fontSize: 29, fontWeight: '800', letterSpacing: -0.5 }, ciudad: { marginTop: 5, fontSize: 10, color: '#718078', fontWeight: '700', letterSpacing: 1.5 },
  tarjeta: { backgroundColor: 'white', padding: 18, borderRadius: 18, marginBottom: 26, borderWidth: 1, borderColor: '#E6ECE6' }, seccion: { fontSize: 19, fontWeight: '800', color: '#20382F' }, apoyo: { fontSize: 12, color: '#78857E', marginTop: 4, marginBottom: 12 },
  campo: { backgroundColor: '#F7F9F6', borderWidth: 1, borderColor: '#E5EBE5', borderRadius: 11, paddingHorizontal: 13, paddingVertical: 11, marginBottom: 9, fontSize: 14 }, boton: { alignItems: 'center', backgroundColor: verde, borderRadius: 11, padding: 12, marginTop: 2 }, botonTexto: { color: 'white', fontSize: 14, fontWeight: '700' }, guardado: { color: verde, marginTop: 10, fontSize: 12, fontWeight: '600' },
  tituloFila: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, badge: { color: verde, backgroundColor: '#DCEEE6', fontSize: 9, fontWeight: '800', letterSpacing: 1, overflow: 'hidden', paddingHorizontal: 9, paddingVertical: 6, borderRadius: 20 }, filtros: { gap: 8, paddingVertical: 12 }, filtro: { paddingVertical: 9, paddingHorizontal: 12, borderRadius: 22, backgroundColor: 'white', borderColor: '#E2E9E2', borderWidth: 1 }, filtroActivo: { backgroundColor: verde, borderColor: verde }, filtroTexto: { fontSize: 12, fontWeight: '600', color: '#607068' }, filtroTextoActivo: { color: 'white' },
  reporte: { backgroundColor: 'white', borderRadius: 15, padding: 15, marginBottom: 10, borderWidth: 1, borderColor: '#E7ECE7' }, reporteFila: { flexDirection: 'row', alignItems: 'center', gap: 7 }, reporteIcono: { fontSize: 14 }, categoria: { color: '#728079', fontSize: 9, fontWeight: '800', letterSpacing: 1, flex: 1 }, estado: { backgroundColor: '#FFF1D9', borderRadius: 12, paddingHorizontal: 8, paddingVertical: 4 }, estadoListo: { backgroundColor: '#DDF2E6' }, estadoTexto: { color: '#806126', fontSize: 8, fontWeight: '800', letterSpacing: .5 }, reporteTitulo: { color: '#263B32', fontSize: 15, fontWeight: '700', marginTop: 12 }, ubicacion: { color: '#7D8982', fontSize: 11, marginTop: 7 },
  vacio: { alignItems: 'center', padding: 30, backgroundColor: 'white', borderRadius: 15 }, vacioIcono: { fontSize: 26 }, vacioTexto: { color: '#718078', marginTop: 8, fontSize: 13 }, pie: { textAlign: 'center', color: '#8A968F', fontSize: 10, marginTop: 16 },
});
