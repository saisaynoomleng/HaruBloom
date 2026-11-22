import { clsx, twMerge } from 'cn';
import type React from 'react';
import { SectionTitle } from '../shared/SectionTitle';
import { toTitleCase } from '@/lib/formatter';
import { TbFlowerFilled } from 'react-icons/tb';

type UserDashboardHero = {
  className?: string;
  title: string;
  eyebrow: string;
  body1: string;
  body2: string;
};

export const UserDashboardHero = ({
  className,
  title,
  eyebrow,
  body1,
  body2,
}: UserDashboardHero): React.JSX.Element => {
  return (
    <div
      className={twMerge(
        clsx(
          'accent-shadow flex flex-col gap-y-2 rounded-lg border px-4 py-2 md:gap-y-4',
          className,
        ),
      )}
    >
      <SectionTitle as="h2" size="sm">
        {toTitleCase(title)}
      </SectionTitle>
      <p data-testid="eyebrow" className="text-fs-500 md:text-fs-600">
        {toTitleCase(eyebrow)}
      </p>

      <p className="flex items-center gap-x-1">
        <span className="text-accent">
          <TbFlowerFilled aria-hidden />
        </span>
        {body1}
      </p>
      <p className="flex items-center gap-x-1">
        <span className="text-accent">
          <TbFlowerFilled aria-hidden />
        </span>
        {body2}
      </p>
    </div>
  );
};
