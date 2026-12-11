'use client';

import { Button } from '@/components/ui/button';
import { toTitleCase } from '@/lib/formatter';
import type { ActionResponse } from '@/lib/types';
import { clsx, twMerge } from 'cn';
import type React from 'react';
import { useState } from 'react';

type FlashcardCardProps = {
  className?: string;
  id: string;
  question: string;
  answer: string;
  createdAt: Date;
  isFeatured: boolean;
  featureAction: (id: string) => Promise<ActionResponse>;
  deleteAction: (id: string) => Promise<ActionResponse>;
};

export const FlashcardCard = ({
  className,
  question,
  answer,
  createdAt,
  isFeatured,
  featureAction,
  deleteAction,
  id,
}: FlashcardCardProps): React.JSX.Element => {
  const [reveal, setReveal] = useState<boolean>(false);

  return (
    <div
      className={twMerge(
        clsx(
          'flex h-50 flex-col gap-y-2 rounded',
          isFeatured ? 'accent-shadow' : 'primary-shadow',
          className,
        ),
      )}
    >
      {reveal ? (
        <p>{answer}</p>
      ) : (
        <p className="text-fs-500 md:text-fs-600">{toTitleCase(question)}</p>
      )}

      {reveal ? (
        <Button className="shadow-none!" onClick={() => setReveal(false)}>
          Hide
        </Button>
      ) : (
        <Button className="shadow-none!" onClick={() => setReveal(true)}>
          Reveal
        </Button>
      )}

      <div className="flex items-center justify-between gap-x-4">
        <div>{/* add tag button */}</div>

        <div className="flex items-center gap-x-2">
          <Button>set feature</Button>
          <Button>delete</Button>
        </div>
      </div>
    </div>
  );
};
