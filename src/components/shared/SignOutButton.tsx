'use client';

import type React from 'react';
import { Button } from '../ui/button';
import { authClient } from '@/lib/auth-client';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

export const SignOutButton = (): React.JSX.Element => {
  const router = useRouter();

  const handleSignOut = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push('/');
        },
        onError: (ctx) => {
          toast.error(ctx.error.message);
        },
      },
    });
  };

  return (
    <Button variant={'destructive'} onClick={handleSignOut}>
      Sign Out
    </Button>
  );
};
