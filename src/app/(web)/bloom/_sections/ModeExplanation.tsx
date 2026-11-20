import { Bounded } from '@/components/shared/Bounded';
import { ModeCard } from '@/components/shared/ModeCard';
import { SectionTitle } from '@/components/shared/SectionTitle';
import type { BLOOM_PAGE_QUERY_RESULT } from '@/sanity/lib/types';
import { clsx, twMerge } from 'cn';
import Image from 'next/image';
import type React from 'react';

type BloomModeExplanationProps = {
  className?: string;
  data: Pick<
    NonNullable<BLOOM_PAGE_QUERY_RESULT>,
    'correctionStyles' | 'learningModes'
  >;
};

export const BloomModeExplanation = ({
  className,
  data,
}: BloomModeExplanationProps): React.JSX.Element | null => {
  if (!data) return null;

  const { learningModes, correctionStyles } = data;

  return (
    <Bounded className={twMerge(clsx('max-md:px-0!', className))} spacing="md">
      <div className="flex flex-col items-center justify-center gap-y-4 md:gap-y-6">
        <p className="text-fs-500 md:text-fs-600">Upcoming Features</p>
        <div className="overflow-hidden">
          <Image
            src={'/upcoming-features.svg'}
            alt=""
            width={1200}
            height={600}
            loading="lazy"
          />
        </div>
      </div>

      <div className="space-y-4 md:space-y-6" id="modes">
        <div className="space-y-2 text-center">
          <SectionTitle as="h2">Choose How You Want To Grow</SectionTitle>
          <p>
            Every mode is a different way to practice with Haru. Pick the one
            that matches your mood today.
          </p>
        </div>

        <div className="flex flex-col gap-y-4 md:flex-row md:justify-around md:gap-x-6">
          {learningModes.map((mode) => (
            <ModeCard
              type="desc"
              key={mode._id}
              detail={mode}
              className="flex-1"
            />
          ))}
        </div>
      </div>

      <div className="space-y-4 md:space-y-6" id="corrections">
        <div className="space-y-2 text-center">
          <SectionTitle as="h2">Choose How You Want To Grow</SectionTitle>
          <p>
            Every mode is a different way to practice with Haru. Pick the one
            that matches your mood today.
          </p>
        </div>

        <div className="flex flex-col gap-y-4 md:flex-row md:justify-around md:gap-x-6">
          {correctionStyles.map((style) => (
            <ModeCard
              type="desc"
              key={style._id}
              detail={style}
              className="flex-1"
            />
          ))}
        </div>
      </div>
    </Bounded>
  );
};
