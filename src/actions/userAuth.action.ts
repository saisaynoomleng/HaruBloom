import 'server-only';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';

type Session = typeof auth.$Infer.Session;

type AuthContext = {
  user: Session['user'];
  session: Session['session'];
};

type AuthFailure = {
  success: false;
  errorMessage: string;
};

type AuthenticatedAction<TArgs extends unknown[], TResult> = (
  context: AuthContext,
  ...args: TArgs
) => Promise<TResult>;

type AuthenticatedActionResult<TResult> = TResult | AuthFailure;

export async function getAuthContext(): Promise<AuthContext | null> {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return null;
  }

  return {
    user: session.user,
    session: session.session,
  };
}
