'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import type React from 'react';
import { useRef } from 'react';
import { Bounded } from '../shared/Bounded';

gsap.registerPlugin(ScrollTrigger);

const LANGUAGES = [
  'General Speaking',
  'IELTS',
  'TOEFL',
  'Duolingo',
  'General Speaking',
  'IELTS',
  'TOEFL',
  'Duolingo',
];

export const HomeLanguageBanner = (): React.JSX.Element => {
  const containerRef = useRef<HTMLElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      const text = textContainerRef.current;

      if (!container || !text) return;

      const tl = gsap.timeline();

      tl.fromTo(
        text,
        { xPercent: 0 },
        {
          xPercent: -200,
          duration: 15,
          repeat: -1,
          ease: 'linear',
        },
      );
    },
    { scope: containerRef },
  );

  return (
    <Bounded
      ref={containerRef}
      className="overflow-hidden max-md:px-0 md:gap-x-6"
    >
      <div
        ref={textContainerRef}
        className="flex-flex-nowrap flex items-center gap-x-4"
      >
        {LANGUAGES.map((l, i) => (
          <p
            key={i}
            className="font-header text-fs-600 md:text-fs-700 block font-bold text-nowrap"
          >
            {l}
          </p>
        ))}
        {LANGUAGES.map((l, i) => (
          <p
            key={i}
            className="font-header text-fs-600 md:text-fs-700 block font-bold text-nowrap"
          >
            {l}
          </p>
        ))}
        {LANGUAGES.map((l, i) => (
          <p
            key={i}
            className="font-header text-fs-600 md:text-fs-700 block font-bold text-nowrap"
          >
            {l}
          </p>
        ))}
      </div>
    </Bounded>
  );
};
