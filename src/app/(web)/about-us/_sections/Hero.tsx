import Image from 'next/image';
import Link from 'next/link';
import type React from 'react';
import { Bounded } from '@/components/shared/Bounded';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { Button } from '@/components/ui/button';

export const Hero = (): React.JSX.Element => {
  return (
    <Bounded className="grid gap-y-4 md:grid-cols-2 md:items-end md:gap-x-6">
      <div className="flex flex-col gap-y-4">
        <SectionTitle as="h1">
          Our <span className="text-secondary text-fs-700">Vision</span>
        </SectionTitle>
        <p className="text-fs-600">Every learner starts as a seed</p>
        <p>
          HaruBloom is an AI English tutor made for Burmese speakers. Whether
          you&apos;re taking your first steps in English or preparing for{' '}
          <span className="text-accent">IELTS</span>,{' '}
          <span className="text-accent">TOEFL</span>, or{' '}
          <span className="text-accent">Duolingo</span>, Haru meets you at your
          level, explains in the language you&apos;re comfortable with, and
          helps you grow a little every day.
        </p>

        <div className="flex items-center gap-x-2">
          <Button asChild>
            <Link href="/chat">Start Chatting with Haru</Link>
          </Button>

          <Button asChild variant="secondary">
            <Link href="/about-us#story">Read our Story</Link>
          </Button>
        </div>
      </div>

      <div className="overflow-hidden">
        <Image
          src={'/about-page/hero.svg'}
          alt="plan garden photo"
          width={600}
          height={600}
          className="min-w-full"
        />
      </div>
    </Bounded>
  );
};
