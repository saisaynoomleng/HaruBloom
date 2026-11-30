'use client';

import type React from 'react';
import { Bounded } from '../shared/Bounded';
import gsap from 'gsap';
import { ScrollTrigger, SplitText } from 'gsap/all';
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, SplitText);

export const HomeMarketingText = (): React.JSX.Element => {
  const containerRef = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const target = containerRef.current;

      if (!target) return;

      const split = SplitText.create(target, {
        type: 'chars',
        smartWrap: true,
        charsClass: 'chars',
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: target,
          start: 'top center',
          end: 'bottom center',
          markers: true,
          scrub: 1,
        },
      });

      tl.set(split.chars, {
        opacity: 0.2,
      });

      tl.to(split.chars, {
        opacity: 1,
        stagger: {
          each: 0.4,
        },
      });
    },
    { scope: containerRef },
  );

  return (
    <Bounded className="text-wrapper mx-auto flex min-h-dvh items-center justify-center max-md:px-0 md:max-w-[60%]">
      <p
        ref={containerRef}
        className="text-fs-700 md:text-fs-800 text-center uppercase"
      >
        A new word <span className="text-accent">today</span> , a better
        conversation <span className="text-accent">Tomorrow</span>. Every little
        bit of practice brings you closer to expressing yourself with{' '}
        <span className="text-accent">confidence</span>. HaruBloom{' '}
        <span className="text-accent">✿</span> gives you a comfortable space to
        make mistakes, ask questions, try new things, and keep improving. No
        pressure to be perfect. Just show up, practice, and let your English{' '}
        <span className="text-accent">bloom</span>.
      </p>
    </Bounded>
  );
};
