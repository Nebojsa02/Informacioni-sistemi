import type { ReactNode } from 'react';
import { Text } from 'react-native';

import { useAuth } from '../auth/AuthContext';
import type { Dozvola } from '../auth/dozvole';
import { Ekran } from './ui';

/** Ako uloga nema dozvolu (npr. ručno upisan URL), umjesto ekrana prikaže poruku. */
export function Zasticeno({ dozvola, children }: { dozvola: Dozvola; children: ReactNode }) {
  const { ima } = useAuth();
  if (ima(dozvola)) return <>{children}</>;
  return (
    <Ekran naslov="Nemate pristup">
      <Text>Vaša uloga nema pristup ovom dijelu aplikacije.</Text>
    </Ekran>
  );
}
