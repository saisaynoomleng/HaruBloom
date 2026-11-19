import type React from 'react';
import { Bounded } from '../shared/Bounded';
import Image from 'next/image';
import { Button } from '../ui/button';
import Link from 'next/link';

const PEOPLE = [
  '/home-page/person-2.svg',
  '/home-page/person-3.svg',
  '/home-page/person-4.svg',
  '/home-page/person-5.svg',
];

export const HomeHero = (): React.JSX.Element => {
  return (
    <Bounded className="max-md:px-0" spacing="md">
      <div className="relative overflow-hidden">
        <Image
          src={'/home-page/main-hero.svg'}
          alt=""
          width={600}
          height={600}
          className="mx-auto min-w-full"
          loading="lazy"
        />
      </div>

      <div className="space-y-2 text-center">
        <p>
          A cozy little corner to practice English, discover new words, and
          become more confident.
        </p>
        <p>No pressure, just bloom at your own pace!</p>
      </div>

      <div className="flex items-center justify-center gap-x-4">
        <Button asChild className="w-40 md:w-50">
          <Link href="/bloom">Let&apos;s Bloom together!</Link>
        </Button>

        <Button asChild variant="secondary" className="w-40 md:w-50">
          <Link href="/contact-us">Contact Us</Link>
        </Button>
      </div>

      <div className="flex items-center justify-center overflow-hidden md:justify-between">
        {PEOPLE.map((p) => (
          <Image
            src={`${p}`}
            key={p}
            width={600}
            height={600}
            alt=""
            className="mx-auto max-w-20 md:max-w-50"
            loading="lazy"
          />
        ))}
      </div>
    </Bounded>
  );
};
