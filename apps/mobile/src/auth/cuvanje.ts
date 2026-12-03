/** Pamti prijavljenog korisnika (web: localStorage). Bez njega bi osvježavanje odjavilo korisnika. */
const KLJUC = 'kud.korisnik';

export function procitaj<T>(): T | null {
  try {
    const v = globalThis.localStorage?.getItem(KLJUC);
    return v ? (JSON.parse(v) as T) : null;
  } catch {
    return null;
  }
}

export function sacuvaj(vrijednost: unknown | null) {
  try {
    if (vrijednost === null) globalThis.localStorage?.removeItem(KLJUC);
    else globalThis.localStorage?.setItem(KLJUC, JSON.stringify(vrijednost));
  } catch {
    // privatni prozor ili blokiran storage: aplikacija radi i bez pamćenja
  }
}
