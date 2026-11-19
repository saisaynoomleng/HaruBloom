'use client'; // Error boundaries must be Client Components

import { Bounded } from '@/components/shared/Bounded';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { Button } from '@/components/ui/button';
import { useEffect } from 'react';

export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <Bounded
      as={'main'}
      size="md"
      isCentered
      className="flex min-h-dvh flex-col items-center justify-center gap-y-4"
    >
      <SectionTitle as="h2" size="md">
        Something went wrong!
      </SectionTitle>
      <Button
        onClick={
          // Attempt to recover by re-fetching and re-rendering the segment
          () => retry()
        }
      >
        Try again
      </Button>
    </Bounded>
  );
}
