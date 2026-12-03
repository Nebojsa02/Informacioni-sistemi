import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

import { procitaj, sacuvaj } from './cuvanje';
import { imaDozvolu, type Dozvola, type StavkaSaTrenerom, type Uloga } from './dozvole';

export interface Korisnik {
  ime: string;
  uloga: Uloga;
  klub: string | null; // admin sistema nije vezan za jedan klub
}

interface AuthStanje {
  korisnik: Korisnik | null;
  ima: (dozvola: Dozvola, stavka?: StavkaSaTrenerom) => boolean;
  prijavi: (korisnik: Korisnik) => void;
  odjavi: () => void;
}

const AuthKontekst = createContext<AuthStanje | null>(null);

/**
 * PRIVREMENO: prijava bez servera (bira se uloga). Kad backend dobije JWT,
 * `prijavi` će zvati POST /api/auth/prijava, a ostatak aplikacije se ne mijenja.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [korisnik, setKorisnik] = useState<Korisnik | null>(() => procitaj<Korisnik>());

  const vrijednost = useMemo<AuthStanje>(() => ({
    korisnik,
    ima: (d, stavka) => (korisnik ? imaDozvolu(korisnik.uloga, d, stavka) : false),
    prijavi: (k) => { sacuvaj(k); setKorisnik(k); },
    odjavi: () => { sacuvaj(null); setKorisnik(null); },
  }), [korisnik]);

  return <AuthKontekst.Provider value={vrijednost}>{children}</AuthKontekst.Provider>;
}

export function useAuth(): AuthStanje {
  const k = useContext(AuthKontekst);
  if (!k) throw new Error('useAuth se koristi samo unutar <AuthProvider>');
  return k;
}
