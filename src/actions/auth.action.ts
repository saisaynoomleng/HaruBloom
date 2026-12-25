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

export const requireUserAuth = async () => {
  const authData = await getUserAuth();

  if (!authData) throw new Error('Unauthorized');

  return authData;
};

export const getAdminAuth = async (): Promise<AuthContext | null> => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) return null;

  const { user } = session;

  const isAdmin = user.role === 'superadmin' || user.role === 'admin';

  if (!isAdmin) return null;

  return {
    user,
    session: session.session,
  };
};
