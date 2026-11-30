import React from 'react';
import { Bounded } from '../shared/Bounded';
import { SectionTitle } from '../shared/SectionTitle';
import type { HOME_PAGE_QUERY_RESULT } from '@/sanity/lib/types';
import { StepCard } from '../shared/StepCard';
import Image from 'next/image';
import { AnimateSlideIn, AnimateSlideInGroup } from '../animations';

const STEPS = [];

type HomeSetupStepProps = {
  step: NonNullable<HOME_PAGE_QUERY_RESULT>['step'];
};

export const HomeSetupStep = ({
  step,
}: HomeSetupStepProps): React.JSX.Element | null => {
  if (!step) return null;

  const { steps } = step;

  return (
    <Bounded className="max-md:px-0" spacing="md">
      <AnimateSlideIn direction="top">
        <SectionTitle as="h2" size="md" className="text-center">
          How it works
        </SectionTitle>
      </AnimateSlideIn>

      <AnimateSlideInGroup
        direction="bottom"
        className="flex flex-col items-center gap-x-4 gap-y-4 md:flex-row md:justify-between"
      >
        {steps?.map((step) => {
          const isLast = step.step === 3;

          return (
            <React.Fragment key={step._key}>
              <StepCard
                media={{
                  src: step.imageUrl as string,
                  alt: step.imageAlt ?? '',
                }}
                step={step.step as number}
                body={step.body as string}
                stepTitle={step.title as string}
                className="w-80 flex-1"
              />

              {!isLast && (
                <div className="hidden md:block">
                  <Image
                    src={'/step-arrow.svg'}
                    alt=""
                    width={100}
                    height={100}
                    loading="lazy"
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </AnimateSlideInGroup>
    </Bounded>
  );
};
