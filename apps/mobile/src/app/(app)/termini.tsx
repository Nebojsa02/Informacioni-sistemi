import { Stack } from 'expo-router';

import { Can } from '../../components/Can';
import { Dugme, Ekran, Kartica, ProbniPodaci } from '../../components/ui';
import { Zasticeno } from '../../components/Zasticeno';
import { termini } from '../../mock/termini';

/**
 * ŠABLON ZA NOVI MODUL — kopirajte ovaj fajl i prilagodite:
 *  1. <Zasticeno dozvola="..."> — ko uopšte smije vidjeti ekran
 *  2. <Stack.Screen options={{ title }}> — naslov u zaglavlju
 *  3. <Can dozvola="..."> — dugmad koja vide samo neke uloge
 *  4. <Can ... stavka={x}> — poštuje „trener može vršiti izmjene“ na toj stavci
 */
export default function Termini() {
  return (
    <Zasticeno dozvola="termini.pregled">
      <Stack.Screen options={{ title: 'Termini proba' }} />
      <Ekran naslov="Termini proba" akcija={<Can dozvola="termini.izmjena"><Dugme naslov="+ Termin" /></Can>}>
        <ProbniPodaci />
        {termini.map((t) => (
          <Kartica
            key={t.id}
            naslov={`${t.dan} ${t.od}–${t.do}`}
            podnaslov={`${t.grupa} · ${t.sala}`}
            desno={<Can dozvola="termini.izmjena" stavka={t}><Dugme naslov="Izmijeni" sporedno /></Can>}
          />
        ))}
      </Ekran>
    </Zasticeno>
  );
}
