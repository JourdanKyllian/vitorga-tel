import { createContext, use, useState, type ReactNode } from 'react';

type Session = {
  signedIn: boolean;
  signIn: () => void;
};

const SessionContext = createContext<Session | null>(null);

// La session n'existe qu'en mémoire : aucune vérification des identifiants ni aucun
// jeton tant que la connexion à l'API n'est pas branchée (P0-06).
export function SessionProvider({ children }: { children: ReactNode }) {
  const [signedIn, setSignedIn] = useState(false);
  return (
    <SessionContext value={{ signedIn, signIn: () => setSignedIn(true) }}>
      {children}
    </SessionContext>
  );
}

export function useSession() {
  const session = use(SessionContext);
  if (!session) {
    throw new Error('useSession doit être appelé sous SessionProvider');
  }
  return session;
}
