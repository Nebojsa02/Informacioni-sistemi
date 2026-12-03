/**
 * Probni podaci za modul Termini. Svaki modul ima SVOJ mock fajl (src/mock/<modul>.ts).
 * Kad backend endpoint bude gotov, ekran umjesto ovoga zove funkciju iz src/api/.
 */
export interface Termin {
  id: string;
  dan: string;
  od: string;
  do: string;
  sala: string;
  grupa: string;
  trenerMoze: boolean;
}

export const termini: Termin[] = [
  { id: 's1', dan: 'Pon', od: '17:00', do: '18:00', sala: 'Mala sala', grupa: 'Pioniri', trenerMoze: true },
  { id: 's2', dan: 'Pon', od: '18:30', do: '20:00', sala: 'Velika sala', grupa: 'Omladinski ansambl', trenerMoze: false },
  { id: 's3', dan: 'Uto', od: '18:00', do: '19:30', sala: 'Mala sala', grupa: 'Mlađa omladina', trenerMoze: true },
  { id: 's4', dan: 'Sri', od: '19:00', do: '21:00', sala: 'Velika sala', grupa: 'Izvođački ansambl', trenerMoze: true },
  { id: 's5', dan: 'Pet', od: '18:00', do: '19:30', sala: 'Sala Doma kulture', grupa: 'Veterani', trenerMoze: false },
];
