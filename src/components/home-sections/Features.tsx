import type React from 'react';
import { Bounded } from '../shared/Bounded';
import { SectionTitle } from '../shared/SectionTitle';
import { GoCheckbox } from 'react-icons/go';
import Image from 'next/image';
import { AnimateSlideIn, AnimateSlideInGroup } from '../animations';

const TOPICS = [
  'Everyday conversations',
  'Travel & culture',
  'Work & career',
  'Technology',
  'Food & lifestyle',
  'IELTS & TOEFL',
];

const FIXES = [
  'Instant grammar corrections',
  'Clear explanations',
  'Better sentence suggestions',
  'Learn from your mistakes',
];

export const HomeFeatures = (): React.JSX.Element => {
  return (
    <Bounded className="max-md:px-0" spacing="md">
      <AnimateSlideIn direction="top">
        <SectionTitle size="md" as="h2" className="text-center">
          Our Signature Features
        </SectionTitle>
      </AnimateSlideIn>

      <div className="flex flex-col gap-y-4 md:flex-row md:items-center md:justify-around">
        <div className="space-y-4 max-md:self-center">
          <AnimateSlideIn direction="left">
            <SectionTitle size="sm" as="h3">
              Select a topic
            </SectionTitle>
          </AnimateSlideIn>

          <AnimateSlideInGroup
            direction="left"
            as={'ul'}
            className="list-inside"
          >
            {TOPICS.map((topic) => (
              <li key={topic} className="flex items-center gap-x-1">
                <span>
                  <GoCheckbox aria-hidden className="text-brand-success" />
                </span>
                <span>{topic}</span>
              </li>
            ))}
          </AnimateSlideInGroup>
        </div>

        <AnimateSlideIn direction="right" className="relative overflow-hidden">
          <Image
            src={'/home-page/topics.svg'}
            alt="phone chat interface"
            width={400}
            height={600}
            priority
            className="mx-auto w-full"
          />
        </AnimateSlideIn>
      </div>

      <div className="flex flex-col gap-y-4 md:flex-row md:items-center md:justify-around">
        <AnimateSlideIn direction="left" className="relative overflow-hidden">
          <Image
            src={'/home-page/fixes.svg'}
            alt="phone chat interface"
            width={400}
            height={600}
            priority
            className="mx-auto min-w-full"
          />
        </AnimateSlideIn>

        <div className="space-y-4 max-md:self-center">
          <AnimateSlideIn direction="right">
            <SectionTitle size="sm" as="h3">
              Grammer Fixes
            </SectionTitle>
          </AnimateSlideIn>

          <AnimateSlideInGroup direction="right" className="list-inside">
            {FIXES.map((fix) => (
              <li key={fix} className="flex items-center gap-x-1">
                <span>
                  <GoCheckbox aria-hidden className="text-brand-success" />
                </span>
                <span>{fix}</span>
              </li>
            ))}
          </AnimateSlideInGroup>
        </div>
      </div>
    </Bounded>
  );
};
