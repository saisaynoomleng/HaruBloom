import { clsx, twMerge } from 'cn';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { IoInformationCircle } from 'react-icons/io5';
import { Bounded } from '@/components/shared/Bounded';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { StepCard } from '@/components/shared/StepCard';
import { Button } from '@/components/ui/button';
import type { BLOOM_PAGE_QUERY_RESULT } from '@/sanity/lib/types';

type BloomHeroProps = {
  className?: string;
  steps: NonNullable<BLOOM_PAGE_QUERY_RESULT>['steps'];
};

export const BloomHero = ({
  className,
  steps,
}: BloomHeroProps): React.JSX.Element | null => {
  if (!steps) return null;

  const { steps: chatSteps } = steps;

  return (
    <Bounded className={twMerge(clsx('max-md:p-0!', className))} spacing="md">
      <div className="space-y-4 text-center md:space-y-6">
        <SectionTitle as="h1" size="md">
          How Does it work?
        </SectionTitle>
        <p>Three small steps and you&apos;re chatting with Haru.</p>
      </div>

      <div className="flex flex-col gap-y-4 md:flex-row md:justify-between md:gap-x-6">
        {chatSteps?.map((s) => {
          const isLast = s.step === 3;

          return (
            <React.Fragment key={s._key}>
              <StepCard
                key={s._key}
                media={{ src: s.imageUrl as string, alt: s.imageAlt ?? '' }}
                step={s.step as number}
                hasShadow={true}
                body={s.body as string}
                hasCTA={s.hasButton as boolean}
                callToAction={{
                  label: s.cta?.label as string,
                  href: s.cta?.href as string,
                }}
                stepTitle={s.title as string}
                className="flex-1"
              />

              {!isLast && (
                <div className="hidden self-center md:block">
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
      </div>

      <div className="flex flex-col items-center justify-center gap-y-2 md:gap-y-4">
        <p className="text-fs-500 md:text-fs-600">
          No setup? We&apos;ll start with Free Bloom and Soft Breeze.
        </p>

        <p className="text-accent flex items-center justify-center">
          <span>
            <IoInformationCircle aria-hidden />
          </span>
          <span>
            Your mode and correction style are locked once a chat starts. Want
            to change them? Change the setting on the top right menu, and it'll
            start with new Mode and Style.
          </span>
        </p>

        <Button asChild>
          <Link href="/chat">Start Chatting right away!</Link>
        </Button>
      </div>
    </Bounded>
  );
};
