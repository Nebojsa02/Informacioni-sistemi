import { Redirect, Stack } from 'expo-router';
import { Pressable, Text } from 'react-native';

import { useAuth } from '../../auth/AuthContext';
import { boje } from '../../tema';

/**
 * Sve unutar (app) traži prijavu; neprijavljen korisnik ide na /prijava.
 * Naslov svakog ekrana se postavlja U SAMOM EKRANU (<Stack.Screen options={{ title }} />),
 * pa ovaj fajl niko ne mora mijenjati kad dodaje novi modul.
 */
export default function AplikacijaRaspored() {
  const { korisnik, odjavi } = useAuth();
  if (!korisnik) return <Redirect href="/prijava" />;

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: boje.primarna },
        headerTintColor: '#fff',
        headerRight: () => (
          <Pressable onPress={odjavi} style={{ paddingHorizontal: 12 }}>
            <Text style={{ color: '#fff' }}>Odjava</Text>
          </Pressable>
        ),
      }}
    />
  );
}
