import { Stack, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Text } from 'react-native';

import { provjeriServer } from '../../api/klijent';
import { useAuth } from '../../auth/AuthContext';
import { NAZIV_ULOGE } from '../../auth/dozvole';
import { Ekran, Kartica, Oznaka } from '../../components/ui';
import { moduli } from '../../moduli';
import { boje } from '../../tema';

export default function Pocetna() {
  const { korisnik, ima } = useAuth();
  const router = useRouter();
  const [server, setServer] = useState<'provjera' | 'dostupan' | 'nedostupan'>('provjera');

  // Provjera da li backend radi (GET /api/status).
  useEffect(() => {
    provjeriServer().then(() => setServer('dostupan')).catch(() => setServer('nedostupan'));
  }, []);

  if (!korisnik) return null;
  const vidljivi = moduli.filter((m) => ima(m.dozvola));

  return (
    <>
      <Stack.Screen options={{ title: 'Početna' }} />
      <Ekran
        naslov={`Zdravo, ${korisnik.ime.split(' ')[0]}`}
        akcija={
          <Oznaka
            tekst={server === 'dostupan' ? 'Server: OK' : server === 'nedostupan' ? 'Server: van mreže' : 'Server: …'}
            boja={server === 'dostupan' ? boje.uspjeh : boje.upozorenje}
          />
        }
      >
        <Text style={{ color: boje.tekstBlijed }}>
          {NAZIV_ULOGE[korisnik.uloga]}{korisnik.klub ? ` · ${korisnik.klub}` : ''}
        </Text>
        {vidljivi.map((m) => (
          <Kartica
            key={m.putanja}
            naslov={m.naslov}
            podnaslov={m.opis}
            desno={m.spreman ? undefined : <Oznaka tekst="U izradi" />}
            onPress={m.spreman ? () => router.push(m.putanja as never) : undefined}
          />
        ))}
      </Ekran>
    </>
  );
}
