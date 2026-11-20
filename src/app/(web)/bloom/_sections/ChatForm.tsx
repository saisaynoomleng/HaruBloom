import { Bounded } from '@/components/shared/Bounded';
import { ModeCard } from '@/components/shared/ModeCard';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { Button } from '@/components/ui/button';
import type { BLOOM_PAGE_QUERY_RESULT } from '@/sanity/lib/types';
import { clsx, twMerge } from 'cn';
import type React from 'react';
import { IoInformationCircle } from 'react-icons/io5';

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
    <Bounded
      className={twMerge(
        clsx(
          'flex flex-col items-center justify-center rounded-lg border-4 p-4 md:p-6',
          className,
        ),
      )}
      spacing="md"
    >
      <div className="space-y-4 text-center">
        <SectionTitle as="h2" size="md">
          A Journey Starts Here
        </SectionTitle>
        <p>
          Everyone learns differently. Choose how you&apos;d like to practice,
          set your goals, and take the next step toward better English.
        </p>
      </div>

      <div className="flex flex-col items-center justify-center gap-y-2">
        <p className="text-fs-500">Choose how you want to grow</p>

        <div className="flex flex-col gap-x-4 gap-y-2 md:flex-row md:justify-around">
          {learningModes.map((mode) => (
            <ModeCard
              key={mode._id}
              detail={mode}
              className="hover:bg-accent/20 flex-1"
            />
          ))}
        </div>
      </div>

      <div className="flex flex-col items-center justify-center gap-y-2">
        <p className="text-fs-500">Choose how Haru helps you improve</p>

        <div className="flex flex-col gap-x-4 gap-y-2 md:flex-row md:justify-around">
          {correctionStyles.map((style) => (
            <ModeCard
              key={style._id}
              detail={style}
              className="hover:bg-accent/20 flex-1"
            />
          ))}
        </div>
      </div>

      <div className="space-y-2 text-center">
        <p className="text-accent flex gap-x-2 text-center md:items-center">
          <span>
            <IoInformationCircle aria-hidden />
          </span>
          <span>
            Your mode and correction style are locked once a chat starts. Want
            to change them? Exit the chat and start a new one.
          </span>
        </p>

        <Button>Start Practicing!</Button>
      </div>
    </Bounded>
  );
};
