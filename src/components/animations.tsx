'use client';

import { useGSAP } from '@gsap/react';
import { clsx, twMerge } from 'cn';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import type React from 'react';
import { useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

type AnimateSlideIn = {
  className?: string;
  duration?: number;
  offset?: number;
  direction: 'top' | 'left' | 'right' | 'bottom';
  children: React.ReactNode;
};

export const AnimateSlideIn = ({
  className,
  duration = 1,
  offset = 100,
  direction,
  children,
}: AnimateSlideIn): React.JSX.Element => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;

      if (!container) return;

      const vars: GSAPTweenVars = {
        duration,
        opacity: 0,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: container,
          start: 'top 70%',
          end: 'bottom center',
          toggleActions: 'play none none none',
        },
      };

      if (direction === 'left') vars.x = -offset;
      if (direction === 'top') vars.y = -offset;
      if (direction === 'bottom') vars.y = offset;
      if (direction === 'right') vars.x = offset;

      gsap.from(container, vars);
    },
    { scope: containerRef },
  );

  return (
    <div ref={containerRef} className={twMerge(clsx(className))}>
      {children}
    </div>
  );
};

export const AnimateSlideInGroup = ({
  className,
  duration = 1,
  offset = 100,
  direction,
  children,
  as: Component = 'div',
}: AnimateSlideIn & { as?: 'div' | 'ul' }): React.JSX.Element => {
  const containerRef = useRef<HTMLDivElement | HTMLUListElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;

      if (!container) return;

      const vars: GSAPTweenVars = {
        duration,
        opacity: 0,
        ease: 'power4.in',
        scrollTrigger: {
          trigger: container,
          start: 'top 70%',
          end: 'bottom center',
          toggleActions: 'play none none none',
        },
        stagger: {
          amount: 0.3,
          from: 'start',
          ease: 'power4.out',
        },
      };

      if (direction === 'left') vars.x = -offset;
      if (direction === 'top') vars.y = -offset;
      if (direction === 'bottom') vars.y = offset;
      if (direction === 'right') vars.x = offset;

      gsap.from(container.children, vars);
    },
    { scope: containerRef },
  );

  return (
    <Component
      ref={
        containerRef as React.Ref<HTMLDivElement> & React.Ref<HTMLUListElement>
      }
      className={twMerge(clsx(className))}
    >
      {children}
    </Component>
  );
};
