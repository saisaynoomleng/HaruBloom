'use client';

import { cn } from 'cn';
import type React from 'react';
import type { SocialProviders } from '@/lib/types';
import { Button } from '../ui/button';

type SocialSignInProps = {
  className?: string;
  action: (strategy: SocialProviders) => Promise<void>;
};

const STRATEGIES = [{ name: 'Google', value: 'google' }] as const;

export const SocialSignIn = ({
  action,
  className,
}: SocialSignInProps): React.JSX.Element => {
  return (
    <div className={cn('flex flex-col gap-y-4', className)}>
      {STRATEGIES.map((s) => (
        <Button
          key={s.name}
          variant={'link'}
          type="button"
          onClick={() => action(s.value as SocialProviders)}
        >
          {s.name}
        </Button>
      ))}
    </div>
  );
};
