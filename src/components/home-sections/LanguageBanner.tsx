import type React from 'react';
import { Bounded } from '../shared/Bounded';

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
  return (
    <Bounded className="flex-flex-nowrap flex items-center gap-x-4 overflow-hidden max-md:px-0 md:gap-x-6">
      {LANGUAGES.map((l, i) => (
        <p
          key={i}
          className="font-header text-fs-600 md:text-fs-700 block font-bold text-nowrap"
        >
          {l}
        </p>
      ))}
    </Bounded>
  );
};
