'use client';

import type React from 'react';
import { Bounded } from '../shared/Bounded';
import Image from 'next/image';
import { Button } from '../ui/button';
import Link from 'next/link';
import { HomeHeroSVG } from '../shared/MainHero';

import gsap from 'gsap';
import { DrawSVGPlugin, SplitText, GSDevTools } from 'gsap/all';
import { useGSAP } from '@gsap/react';
import { useRef } from 'react';

gsap.registerPlugin(DrawSVGPlugin, SplitText, GSDevTools);

const PEOPLE = [
  '/home-page/person-2.svg',
  '/home-page/person-3.svg',
  '/home-page/person-4.svg',
  '/home-page/person-5.svg',
];

export const HomeHero = (): React.JSX.Element => {
  const containerRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const textContainerRef = useRef<HTMLParagraphElement>(null);
  const buttonContainerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      const svg = svgRef.current;
      const textContainer = textContainerRef.current;
      const buttonContainer = buttonContainerRef.current;

      if (!svg || !container || !textContainer || !buttonContainer) return;

      const paths = svg.querySelectorAll(':scope > path');
      const split = SplitText.create(textContainer, {
        type: 'chars',
        // mask: 'chars',
        smartWrap: true,
      });
      const buttons = buttonContainer.querySelectorAll('a');

      const tl = gsap.timeline();
      GSDevTools.create({
        animation: tl,
      });

      tl.fromTo(
        paths,
        { autoAlpha: 0, drawSVG: '0%' },
        { autoAlpha: 1, stagger: { amount: 0.5 }, drawSVG: '100%' },
      );

      tl.from(split.chars, {
        opacity: 0,
        yPercent: 100,
        stagger: {
          each: 0.001,
          ease: 'power4.in',
          from: 'random',
        },
      });

      tl.fromTo(
        buttons,
        {
          autoAlpha: 0,
          y: 30,
        },
        {
          autoAlpha: 1,
          y: 0,
          stagger: 0.2,
        },
      );
    },
    { scope: containerRef },
  );

  return (
    <Bounded className="max-md:px-0" spacing="md" ref={containerRef}>
      <HomeHeroSVG ref={svgRef} />

      <p
        ref={textContainerRef}
        className="mx-auto max-w-[80%] text-center md:max-w-[50%]"
      >
        A cozy little corner to practice English, discover new words, and become
        more confident. No pressure, just bloom at your own pace!
      </p>

      <div
        ref={buttonContainerRef}
        className="flex items-center justify-center gap-x-4"
      >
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
