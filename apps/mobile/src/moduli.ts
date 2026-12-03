import type { Dozvola } from './auth/dozvole';

/**
 * Moduli na početnom ekranu. Kartica se prikazuje samo ulogama koje imaju dozvolu.
 *
 * KAKO DODATI SVOJ MODUL:
 *  1. napravite ekran src/app/(app)/<putanja>.tsx (kopirajte termini.tsx kao šablon)
 *  2. u SVOM redu ispod promijenite spreman: false → true
 * Ne mijenjajte tuđe redove.
 */
export interface Modul {
  putanja: string;
  naslov: string;
  opis: string;
  dozvola: Dozvola;
  spreman: boolean;
}

export const moduli: Modul[] = [
  { putanja: '/klubovi', naslov: 'Klubovi', opis: 'Dodavanje klubova i njihovih sekretara', dozvola: 'klubovi.upravljanje', spreman: false },
  { putanja: '/clanovi', naslov: 'Članovi i grupe', opis: 'Članovi po starosnim grupama', dozvola: 'clanovi.pregled', spreman: false },
  { putanja: '/clanarine', naslov: 'Članarine', opis: 'Uplate po mjesecima sezone', dozvola: 'clanarine.pregled', spreman: false },
  { putanja: '/obavjestenja', naslov: 'Obavještenja', opis: 'Obavještenja za grupe i roditelje', dozvola: 'obavjestenja.pregled', spreman: false },
  { putanja: '/termini', naslov: 'Termini proba', opis: 'Raspored po salama i danima', dozvola: 'termini.pregled', spreman: true },
  { putanja: '/nastupi', naslov: 'Nastupi i putovanja', opis: 'Prijave i spiskovi učesnika', dozvola: 'nastupi.pregled', spreman: false },
  { putanja: '/nosnje', naslov: 'Nošnje', opis: 'Stanje po igri, dijelu, polu i veličini', dozvola: 'nosnje.pregled', spreman: false },
  { putanja: '/inventar', naslov: 'Inventar', opis: 'Instrumenti i oprema kluba', dozvola: 'inventar.pregled', spreman: false },
  { putanja: '/podesavanja', naslov: 'Podešavanja kluba', opis: 'Moduli, sezona, boja i logo', dozvola: 'podesavanja.kluba', spreman: false },
];
