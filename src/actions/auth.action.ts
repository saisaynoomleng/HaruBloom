import 'server-only';
import { headers } from 'next/headers';
import { auth } from '@/lib/auth';

type Session = typeof auth.$Infer.Session;

type AuthContext = {
  user: Session['user'];
  session: Session['session'];
};

export const getUserAuth = async (): Promise<AuthContext | null> => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) return null;

  return {
    user: session.user,
    session: session.session,
  };
};
