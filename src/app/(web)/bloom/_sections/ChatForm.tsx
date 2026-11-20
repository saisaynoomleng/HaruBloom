import { Bounded } from '@/components/shared/Bounded';
import { SectionTitle } from '@/components/shared/SectionTitle';
import type { BLOOM_PAGE_QUERY_RESULT } from '@/sanity/lib/types';
import { clsx, twMerge } from 'cn';
import type React from 'react';

type BloomChatForm = {
  className?: string;
  data: Pick<
    NonNullable<BLOOM_PAGE_QUERY_RESULT>,
    'correctionStyles' | 'learningModes'
  >;
};

export const BloomChatForm = ({
  className,
  data,
}: BloomChatForm): React.JSX.Element | null => {
  if (!data) return null;

  const { learningModes, correctionStyles } = data;

  return (
    <Bounded className={twMerge(clsx('', className))} spacing="md">
      <div className="space-y-4">
        <SectionTitle as="h2" size="md">
          A Journey Starts Here
        </SectionTitle>
        <p>
          Everyone learns differently. Choose how you&apos;d like to practice,
          set your goals, and take the next step toward better English.
        </p>
      </div>
    </Bounded>
  );
};
