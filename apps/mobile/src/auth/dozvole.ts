/**
 * Uloge i dozvole — JEDINO mjesto koje odlučuje ko šta vidi.
 *
 *  - Admin sistema upravlja klubovima i korisnicima.
 *  - Sekretar vodi klub: članove, članarine, obavještenja, termine, nastupe, nošnje, inventar.
 *  - Trener vidi svoje grupe i termine; mijenja grupu, termin ili nastup samo ako je
 *    na toj stavci uključeno „trener može vršiti izmjene“ (trenerMoze).
 *    Trener NE šalje i NE vidi obavještenja.
 *  - Član/roditelj vidi svoje članarine, obavještenja, termine i nastupe.
 */

export type Uloga = 'ADMIN' | 'SEKRETAR' | 'TRENER' | 'CLAN';

export const NAZIV_ULOGE: Record<Uloga, string> = {
  ADMIN: 'Admin sistema',
  SEKRETAR: 'Sekretar',
  TRENER: 'Trener',
  CLAN: 'Član / roditelj',
};

export type Dozvola =
  | 'klubovi.upravljanje'
  | 'clanovi.pregled'
  | 'clanovi.izmjena'
  | 'clanarine.pregled'
  | 'clanarine.izmjena'
  | 'obavjestenja.pregled'
  | 'obavjestenja.slanje'
  | 'termini.pregled'
  | 'termini.izmjena'
  | 'nastupi.pregled'
  | 'nastupi.izmjena'
  | 'nosnje.pregled'
  | 'nosnje.izmjena'
  | 'inventar.pregled'
  | 'podesavanja.kluba';

const OSNOVNE: Record<Uloga, Dozvola[]> = {
  ADMIN: ['klubovi.upravljanje'],
  SEKRETAR: [
    'clanovi.pregled', 'clanovi.izmjena',
    'clanarine.pregled', 'clanarine.izmjena',
    'obavjestenja.pregled', 'obavjestenja.slanje',
    'termini.pregled', 'termini.izmjena',
    'nastupi.pregled', 'nastupi.izmjena',
    'nosnje.pregled', 'nosnje.izmjena',
    'inventar.pregled',
    'podesavanja.kluba',
  ],
  TRENER: ['clanovi.pregled', 'termini.pregled', 'nastupi.pregled', 'nosnje.pregled'],
  CLAN: ['clanarine.pregled', 'obavjestenja.pregled', 'termini.pregled', 'nastupi.pregled'],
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
