'use client';

import { useRouter } from 'next/navigation';
import type React from 'react';
import { createContext, useContext, useEffect } from 'react';
import { authClient } from '@/lib/auth-client';

type SessionContext = {
  session: NonNullable<ReturnType<typeof authClient.useSession>['data']>;
};

const SessionContext = createContext<SessionContext | null>(null);

export const UserSessionContextProvider = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  useEffect(() => {
    if (!isPending && !session) {
      router.replace('/sign-in');
    }
  }, [isPending, session, router]);

  if (isPending || !session) return null;

  return (
    <SessionContext.Provider value={{ session }}>
      {children}
    </SessionContext.Provider>
  );
};

export const useUserSessionContext = () => {
  const context = useContext(SessionContext);

  if (!context) {
    throw new Error(
      'useUserSessionContext must be used within UserSessionContextProvider',
    );
  }

  return context;
};
