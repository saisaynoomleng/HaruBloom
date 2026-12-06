'use client';

import type { SocialProviders } from '@/lib/types';
import type React from 'react';
import { Button } from '../ui/button';
import { clsx, twMerge } from 'cn';

type SocialSignInProps = {
  className?: string;
  action: (strategy: SocialProviders) => Promise<void>;
};

const STRATEGIES = [
  { name: 'Google', value: 'google' },
  // { name: 'Facebook', value: 'facebook' },
  // { name: 'LinkedIn', value: 'linkedin' },
] as const;

export const SocialSignIn = ({
  action,
  className,
}: SocialSignInProps): React.JSX.Element => {
  return (
    <div className={twMerge(clsx('flex flex-col gap-y-4', className))}>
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
