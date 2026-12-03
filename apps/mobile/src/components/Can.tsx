import type { ReactNode } from 'react';

import { useAuth } from '../auth/AuthContext';
import type { Dozvola, StavkaSaTrenerom } from '../auth/dozvole';

/**
 * Prikazuje sadržaj samo ako korisnik ima dozvolu.
 *   <Can dozvola="clanovi.izmjena"><Dugme naslov="+ Član" /></Can>
 *   <Can dozvola="termini.izmjena" stavka={termin}><Dugme naslov="Izmijeni" /></Can>
 */
export function Can({ dozvola, stavka, children, inace = null }: {
  dozvola: Dozvola;
  stavka?: StavkaSaTrenerom;
  children: ReactNode;
  inace?: ReactNode;
}) {
  const { ima } = useAuth();
  return <>{ima(dozvola, stavka) ? children : inace}</>;
}
