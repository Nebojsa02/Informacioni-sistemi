import type { Dozvola } from './auth/dozvole';

/**
 * Moduli na početnom ekranu. Kartica se prikazuje samo ulogama koje imaju dozvolu.
 *
 * KAKO UKLJUČITI SVOJ MODUL:
 *  1. napravite ekran src/app/(app)/<putanja>.tsx (šablon: termini.tsx)
 *  2. u SVOM redu ispod promijenite spreman: false → true
 * Ne mijenjajte tuđe redove i ne dodajte nove bez dogovora.
 */
export interface Modul {
  putanja: string;
  naslov: string;
  opis: string;
  dozvola: Dozvola;
  spreman: boolean;
}

export const moduli: Modul[] = [
  // Mojsije
  { putanja: '/klubovi', naslov: 'Klubovi', opis: 'Klubovi i nalozi sekretara', dozvola: 'klubovi.upravljanje', spreman: false },
  { putanja: '/nastupi', naslov: 'Nastupi i putovanja', opis: 'Prijave, spiskovi učesnika i uplate', dozvola: 'nastupi.pregled', spreman: false },
  // Nataša
  { putanja: '/clanovi', naslov: 'Članovi', opis: 'Članovi po grupama', dozvola: 'clanovi.pregled', spreman: false },
  { putanja: '/prisustvo', naslov: 'Prisustvo', opis: 'Prisustvo na treninzima', dozvola: 'prisustvo.pregled', spreman: false },
  // Dijana
  { putanja: '/grupe', naslov: 'Grupe i treneri', opis: 'Starosne grupe i nalozi trenera', dozvola: 'grupe.upravljanje', spreman: false },
  { putanja: '/clanarine', naslov: 'Članarine', opis: 'Uplate po mjesecima sezone i dugovanja', dozvola: 'clanarine.pregled', spreman: false },
  // Anđela
  { putanja: '/obavjestenja', naslov: 'Obavještenja', opis: 'Obavještenja za grupe i roditelje', dozvola: 'obavjestenja.pregled', spreman: false },
  { putanja: '/zaduzenja', naslov: 'Zaduženja opreme', opis: 'Nošnje i oprema zadužene članovima', dozvola: 'zaduzenja.pregled', spreman: false },
  { putanja: '/galerija', naslov: 'Fotogalerija', opis: 'Fotografije sa nastupa i proba', dozvola: 'galerija.pregled', spreman: false },
  { putanja: '/klub', naslov: 'O klubu', opis: 'Informacije i kontakt kluba', dozvola: 'klub.pregled', spreman: false },
  // Nebojša
  { putanja: '/termini', naslov: 'Raspored treninga', opis: 'Termini po salama i danima', dozvola: 'termini.pregled', spreman: true },
  { putanja: '/sale', naslov: 'Sale', opis: 'Sale u kojima se drže treninzi', dozvola: 'sale.upravljanje', spreman: false },
  { putanja: '/analitika', naslov: 'Analitika i izvještaji', opis: 'Prihodi, rashodi, uplate; izvoz u Excel/PDF', dozvola: 'analitika.pregled', spreman: false },
];
