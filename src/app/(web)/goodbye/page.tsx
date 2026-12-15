import Image from 'next/image';
import type React from 'react';
import { Bounded } from '@/components/shared/Bounded';
import { SectionTitle } from '@/components/shared/SectionTitle';

const GoodbyePage = (): React.JSX.Element => {
  return (
    <Bounded
      as={'main'}
      spacing="lg"
      size="md"
      isCentered
      className="flex min-h-dvh flex-col items-center justify-center gap-y-2 text-center"
    >
      <div className="space-y-2">
        <SectionTitle as="h1" size="lg">
          Until we bloom again
        </SectionTitle>
        <p className="text-fs-500">We&apos;re sorry to see you go!</p>
        <p className="text-fs-500">
          Your subscription has been canceled. You can continue enjoying your
          current plan until the end of your billing period.
        </p>
        <p className="text-fs-500">
          Thank you for being part of{' '}
          <span className="text-accent font-semibold">HaruBloom</span> and
          letting us be a small part of your English learning journey.
        </p>
        <p className="text-fs-500">We&apos;re sorry to see you go!</p>
      </div>

      <div className="relative h-45.75 w-50 overflow-hidden">
        <Image
          src={'/goodbye.svg'}
          alt="unplug image"
          fill
          priority
          className="mx-auto object-cover"
          sizes="(max-width: 200px) 100vw 66vw"
        />
      </div>
    </Bounded>
  );
};

export default GoodbyePage;
