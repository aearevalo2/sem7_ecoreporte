import { Stack } from 'expo-router';
import { SQLiteProvider } from 'expo-sqlite';
import { inicializarBase } from '../src/db/base';

export default function Layout() {
  return (
    <SQLiteProvider databaseName="ecoreporte.db" onInit={inicializarBase}>
      <Stack screenOptions={{ headerShown: false }} />
    </SQLiteProvider>
  );
}
