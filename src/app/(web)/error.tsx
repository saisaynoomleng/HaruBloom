'use client'; // Error boundaries must be Client Components

import Image from 'next/image';
import { useEffect } from 'react';
import { Bounded } from '@/components/shared/Bounded';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { Button } from '@/components/ui/button';

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Bounded
      as={'main'}
      size="md"
      isCentered
      className="flex min-h-dvh flex-col items-center justify-center gap-y-2 text-center"
      spacing="lg"
    >
      <SectionTitle as="h1" size="md">
        Oops...Something isn&apos;s right.
      </SectionTitle>
      <p className="text-fs-500 md:text-fs-600 md:max-w-[80%]">
        Looks like something didn't go as planned. We're having a little trouble
        loading this page. It might just be a temporary hiccup.
      </p>
      <Button onClick={() => retry()}>Try again</Button>

      <div className="relative h-48.5 w-50 overflow-hidden">
        <Image
          src={'/error.svg'}
          alt="barricade photo"
          fill
          priority
          className="mx-auto object-cover"
          sizes="(max-width: 200px) 100vw 66vw"
        />
      </div>
    </Bounded>
  );
}
