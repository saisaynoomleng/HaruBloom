'use client';

import { cn } from 'cn';
import { useSearchParams } from 'next/navigation';
import type React from 'react';
import { replaceUnderscore, toTitleCase } from '@/lib/formatter';

type CurrentChatSettingProps = {
  className?: string;
};

export const CurrentChatSetting = ({
  className,
}: CurrentChatSettingProps): React.JSX.Element => {
  const searchParams = useSearchParams();

  const mode = searchParams.get('mode') ?? 'free_conversation';
  const style = searchParams.get('style') ?? 'gentle';

  return (
    <div className={cn('flex items-center gap-x-2', className)}>
      <p className="dashboard-section p-2">
        Current Chat Mode:{' '}
        <span className="text-accent">
          {toTitleCase(replaceUnderscore(mode))}
        </span>
      </p>
      <p className="dashboard-section p-2">
        Current Correction Style:{' '}
        <span className="text-accent">
          {toTitleCase(replaceUnderscore(style))}
        </span>
      </p>
    </div>
  );
};
