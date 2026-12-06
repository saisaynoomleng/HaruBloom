'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { authClient } from '@/lib/auth-client';
import type { SocialProviders } from '@/lib/types';
import { clsx, twMerge } from 'cn';
import { useEffect, useState } from 'react';

type Link = {
  label: string;
  provider: SocialProviders;
};

const LINKS: Link[] = [
  { label: 'Google', provider: 'google' },
  // { label: 'Facebook', provider: 'facebook' },
  // { label: 'LinkedIn', provider: 'linkedin' },
];

interface Account {
  id: string;
  providerId: string;
  provider: string;
  createdAt: Date;
}

export const AccountLinkingForm = ({ className }: { className?: string }) => {
  const [accounts, setAccounts] = useState<Account[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    authClient.listAccounts().then((result) => {
      if (result.data) {
        setAccounts(result.data);
      }
      setIsLoading(false);
    });
  }, []);

  const handleLinking = async (provider: SocialProviders) => {
    await authClient.linkSocial({
      provider,
      callbackURL: '/account/callback', // Required
    });
  };

  const handleUnlink = async (accountId: string) => {
    await authClient.unlinkAccount({ accountId });
    // Refresh the list
    const result = await authClient.listAccounts();
    if (result.data) {
      setAccounts(result.data);
    }
  };

  const isLinked = (provider: SocialProviders) =>
    accounts?.some((acc) => acc.providerId === provider);

  const getAccount = (provider: SocialProviders) =>
    accounts?.find((acc) => acc.providerId === provider);

  return (
    <Card className={twMerge(clsx('dashboard-section', className))}>
      <CardHeader>
        <CardTitle className="form-title"> Account linking </CardTitle>{' '}
      </CardHeader>
      <CardContent>
        {' '}
        {LINKS.map((link) => {
          const linked = isLinked(link.provider);
          const account = getAccount(link.provider);

          return (
            <div
              key={link.label}
              className="flex items-center justify-between gap-2"
            >
              <p className="text-fs-500">{link.label}</p>

              <div className="flex gap-x-2">
                <Button
                  variant={linked ? 'outline' : 'default'}
                  disabled={isLoading || linked}
                  onClick={() => handleLinking(link.provider)}
                >
                  {linked ? `${link.label} Linked` : `Link ${link.label}`}
                </Button>
                {linked && account && (
                  <Button
                    variant="destructive"
                    onClick={() => handleUnlink(account.id)}
                    disabled={isLoading}
                  >
                    Unlink
                  </Button>
                )}
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
};
