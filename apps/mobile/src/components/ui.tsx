import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { boje, razmak } from '../tema';

/** Okvir ekrana: naslov, opcionalna akcija desno i sadržaj koji se skrola. */
export function Ekran({ naslov, akcija, children }: { naslov: string; akcija?: ReactNode; children: ReactNode }) {
  return (
    <ScrollView style={s.ekran} contentContainerStyle={s.sadrzaj}>
      <View style={s.zaglavlje}>
        <Text style={s.naslov}>{naslov}</Text>
        {akcija}
      </View>
      {children}
    </ScrollView>
  );
}

/** Kartica — osnovni element interfejsa. */
export function Kartica({ naslov, podnaslov, desno, onPress, children }: {
  naslov: string;
  podnaslov?: string;
  desno?: ReactNode;
  onPress?: () => void;
  children?: ReactNode;
}) {
  return (
    <Pressable onPress={onPress} disabled={!onPress} style={({ pressed }) => [s.kartica, pressed && s.pritisnuto]}>
      <View style={s.red}>
        <View style={s.rastegni}>
          <Text style={s.karticaNaslov}>{naslov}</Text>
          {podnaslov ? <Text style={s.blijed}>{podnaslov}</Text> : null}
        </View>
        {desno}
      </View>
      {children}
    </Pressable>
  );
}

export function Dugme({ naslov, onPress, sporedno = false }: { naslov: string; onPress?: () => void; sporedno?: boolean }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [s.dugme, sporedno && s.dugmeSporedno, pressed && s.pritisnuto]}>
      <Text style={[s.dugmeTekst, sporedno && s.dugmeTekstSporedno]}>{naslov}</Text>
    </Pressable>
  );
}

export function Oznaka({ tekst, boja = boje.tekstBlijed }: { tekst: string; boja?: string }) {
  return <Text style={[s.oznaka, { color: boja, borderColor: boja }]}>{tekst}</Text>;
}

/** Traka koja podsjeća da su podaci probni dok backend ne bude gotov. */
export function ProbniPodaci() {
  return <Text style={s.probno}>Prikazani su probni podaci — povezivanje sa serverom slijedi kad baza bude gotova.</Text>;
}

const s = StyleSheet.create({
  ekran: { flex: 1, backgroundColor: boje.pozadina },
  sadrzaj: { padding: razmak.l, gap: razmak.m, maxWidth: 900, width: '100%', alignSelf: 'center' },
  zaglavlje: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: razmak.m },
  naslov: { fontSize: 24, fontWeight: '700', color: boje.tekst, flexShrink: 1 },
  kartica: { backgroundColor: boje.kartica, borderRadius: 12, padding: razmak.l, borderWidth: 1, borderColor: boje.ivica, gap: razmak.s },
  pritisnuto: { opacity: 0.7 },
  red: { flexDirection: 'row', alignItems: 'center', gap: razmak.m },
  rastegni: { flex: 1 },
  karticaNaslov: { fontSize: 16, fontWeight: '600', color: boje.tekst },
  blijed: { color: boje.tekstBlijed, marginTop: 2 },
  dugme: { backgroundColor: boje.primarna, paddingVertical: 10, paddingHorizontal: razmak.l, borderRadius: 8, alignItems: 'center' },
  dugmeSporedno: { backgroundColor: 'transparent', borderWidth: 1, borderColor: boje.primarna },
  dugmeTekst: { color: '#fff', fontWeight: '600' },
  dugmeTekstSporedno: { color: boje.primarna },
  oznaka: { borderWidth: 1, borderRadius: 999, paddingHorizontal: 8, paddingVertical: 2, fontSize: 12, fontWeight: '600' },
  probno: { backgroundColor: boje.primarnaSvijetla, color: boje.primarna, padding: razmak.s, borderRadius: 8, fontSize: 12 },
});
