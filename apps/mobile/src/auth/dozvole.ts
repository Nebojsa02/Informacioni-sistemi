/**
 * Uloge i dozvole — JEDINO mjesto koje odlučuje ko šta vidi.
 * Vlasnik fajla: Nebojša (CODEOWNERS). Nova dozvola = PR uz njegovo odobrenje.
 *
 *  - Admin sistema upravlja klubovima i nalozima sekretara.
 *  - Sekretar vodi klub.
 *  - Trener vidi svoje grupe, termine, prisustvo, nastupe i zaduženja; mijenja člana,
 *    termin ili nastup samo ako je na toj stavci uključeno „trener može vršiti izmjene“.
 *    Trener NE šalje i NE vidi obavještenja.
 *  - Član/roditelj vidi svoje članarine, prisustvo, zaduženja, obavještenja, termine i nastupe.
 */

export type Uloga = 'ADMIN' | 'SEKRETAR' | 'TRENER' | 'CLAN';

export const NAZIV_ULOGE: Record<Uloga, string> = {
  ADMIN: 'Admin sistema',
  SEKRETAR: 'Sekretar',
  TRENER: 'Trener',
  CLAN: 'Član / roditelj',
};

export type Dozvola =
// Mojsije
  | 'klubovi.upravljanje'
  | 'nastupi.pregled'
  | 'nastupi.izmjena'
  | 'nastupi.prijava'
  // Nataša
  | 'clanovi.pregled'
  | 'clanovi.izmjena'
  | 'prisustvo.pregled'
  | 'prisustvo.evidencija'
  // Dijana
  | 'grupe.upravljanje'
  | 'clanarine.pregled'
  | 'clanarine.izmjena'
  // Anđela
  | 'klub.pregled'
  | 'klub.izmjena'
  | 'obavjestenja.pregled'
  | 'obavjestenja.slanje'
  | 'galerija.pregled'
  | 'galerija.dodavanje'
  | 'zaduzenja.pregled'
  | 'zaduzenja.izmjena'
  // Nebojša
  | 'termini.pregled'
  | 'termini.izmjena'
  | 'sale.upravljanje'
  | 'analitika.pregled';

const OSNOVNE: Record<Uloga, Dozvola[]> = {
  ADMIN: ['klubovi.upravljanje'],
  SEKRETAR: [
    'nastupi.pregled', 'nastupi.izmjena',
    'clanovi.pregled', 'clanovi.izmjena',
    'prisustvo.pregled',
    'grupe.upravljanje',
    'clanarine.pregled', 'clanarine.izmjena',
    'klub.pregled', 'klub.izmjena',
    'obavjestenja.pregled', 'obavjestenja.slanje',
    'galerija.pregled', 'galerija.dodavanje',
    'zaduzenja.pregled', 'zaduzenja.izmjena',
    'termini.pregled', 'termini.izmjena',
    'sale.upravljanje',
    'analitika.pregled',
  ],
  TRENER: [
    'nastupi.pregled',
    'clanovi.pregled',
    'prisustvo.pregled', 'prisustvo.evidencija',
    'klub.pregled',
    'galerija.pregled',
    'zaduzenja.pregled',
    'termini.pregled',
  ],
  CLAN: [
    'nastupi.pregled', 'nastupi.prijava',
    'prisustvo.pregled',
    'clanarine.pregled',
    'klub.pregled',
    'obavjestenja.pregled',
    'galerija.pregled',
    'zaduzenja.pregled',
    'termini.pregled',
  ],
};

/** Izmjene koje trener smije samo na stavci koja ima trenerMoze = true. */
const TRENER_IZMJENE: Dozvola[] = ['clanovi.izmjena', 'termini.izmjena', 'nastupi.izmjena'];

/** Stavka koja nosi checkbox „trener može vršiti izmjene“ (grupa, termin, nastup/putovanje). */
export interface StavkaSaTrenerom {
  trenerMoze?: boolean;
}

/** Da li uloga ima dozvolu. Za izmjenu konkretne stavke proslijedite i stavku. */
export function imaDozvolu(uloga: Uloga, dozvola: Dozvola, stavka?: StavkaSaTrenerom): boolean {
  if (OSNOVNE[uloga].includes(dozvola)) return true;
  return uloga === 'TRENER' && TRENER_IZMJENE.includes(dozvola) && stavka?.trenerMoze === true;
}
