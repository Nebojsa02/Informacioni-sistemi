import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { AuthProvider } from '../auth/AuthContext';

/** Korijen aplikacije: cijela aplikacija zna ko je prijavljen. */
export default function KorijenskiRaspored() {
  return (
    <AuthProvider>
      <StatusBar style="dark" />
      <Slot />
    </AuthProvider>
  );
}
