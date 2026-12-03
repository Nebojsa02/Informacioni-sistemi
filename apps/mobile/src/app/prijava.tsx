import { Redirect, useRouter } from 'expo-router';
import { Text } from 'react-native';

import { useAuth } from '../auth/AuthContext';
import { NAZIV_ULOGE, type Uloga } from '../auth/dozvole';
import { Ekran, Kartica } from '../components/ui';
import { boje } from '../tema';

/** PRIVREMENA prijava: bira se uloga. Zamjenjuje se formom (email + lozinka) kad stigne JWT. */
const PROBNI: { uloga: Uloga; ime: string; klub: string | null }[] = [
  { uloga: 'ADMIN', ime: 'Admin sistema', klub: null },
  { uloga: 'SEKRETAR', ime: 'Ivana Sekretar', klub: 'KUD „Mladost“' },
  { uloga: 'TRENER', ime: 'Marko Petrović', klub: 'KUD „Mladost“' },
  { uloga: 'CLAN', ime: 'Milica Jovanović', klub: 'KUD „Mladost“' },
];

export default function Prijava() {
  const { korisnik, prijavi } = useAuth();
  const router = useRouter();
  if (korisnik) return <Redirect href="/" />;

  return (
    <Ekran naslov="KUD Evidencija">
      <Text style={{ color: boje.tekstBlijed }}>Probna prijava — izaberite ulogu da vidite šta ona vidi.</Text>
      {PROBNI.map((p) => (
        <Kartica
          key={p.uloga}
          naslov={NAZIV_ULOGE[p.uloga]}
          podnaslov={p.klub ? `${p.ime} · ${p.klub}` : p.ime}
          onPress={() => {
            prijavi({ ime: p.ime, uloga: p.uloga, klub: p.klub });
            router.replace('/');
          }}
        />
      ))}
    </Ekran>
  );
}
