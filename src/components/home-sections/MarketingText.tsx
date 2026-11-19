import type React from 'react';
import { Bounded } from '../shared/Bounded';

export const HomeMarketingText = (): React.JSX.Element => {
  return (
    <Bounded className="mx-auto max-md:px-0 md:max-w-[60%]">
      <p className="text-fs-700 md:text-fs-800 text-center uppercase">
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
