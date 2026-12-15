'use client';

import { useRouter } from 'next/navigation';
import type React from 'react';
import { toast } from 'sonner';
import { authClient } from '@/lib/auth-client';
import { Button } from '../ui/button';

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
