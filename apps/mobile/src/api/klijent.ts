/**
 * Jedino mjesto koje zove backend. Ekrani zovu funkcije iz src/api/*, nikad fetch direktno.
 * Adresa servera: EXPO_PUBLIC_API_URL u apps/mobile/.env (primjer u .env.example).
 */
const API_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:8080';

/** Isti oblik kao ApiGreska na backendu. */
export interface ApiGreska {
  status: number;
  poruka: string;
  polja: Record<string, string>;
  vrijeme: string;
}

export class GreskaZahtjeva extends Error {
  constructor(public readonly greska: ApiGreska) {
    super(greska.poruka);
  }
}

let token: string | null = null;
export function postaviToken(t: string | null) {
  token = t;
}

export async function zahtjev<T>(putanja: string, opcije: RequestInit = {}): Promise<T> {
  let odgovor: Response;
  try {
    odgovor = await fetch(`${API_URL}${putanja}`, {
      ...opcije,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...opcije.headers,
      },
    });
  } catch {
    throw new GreskaZahtjeva({ status: 0, poruka: 'Server nije dostupan. Provjerite internet vezu.', polja: {}, vrijeme: new Date().toISOString() });
  }
  if (!odgovor.ok) {
    const tijelo = (await odgovor.json().catch(() => null)) as ApiGreska | null;
    throw new GreskaZahtjeva(tijelo ?? { status: odgovor.status, poruka: 'Zahtjev nije uspio.', polja: {}, vrijeme: new Date().toISOString() });
  }
  return (odgovor.status === 204 ? undefined : await odgovor.json()) as T;
}

/** GET /api/status — provjera da backend radi. */
export function provjeriServer() {
  return zahtjev<{ status: string; aplikacija: string; vrijeme: string }>('/api/status');
}
