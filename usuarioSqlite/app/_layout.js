import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { inicializarDB } from '../database/database';

export default function RootLayout() {
  const [mostrandoSplash, setMostrandoSplash] = useState(true);

  useEffect(() => {
    const prepararBD = async () => {
      await inicializarDB();
    };
    prepararBD();
  }, []);


  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="detalle" options={{ title: "Detalles del usuario" }} />
      <Stack.Screen name="actualiza" options={{ title: "Actualizar usuario" }} />
    </Stack>
  );
}

const styles = StyleSheet.create({
  fondoSplash: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  contenedorLogo: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoSplash: {
    width: 160,
    height: 160,
  },
});