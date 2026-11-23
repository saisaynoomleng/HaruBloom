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
          'dashboard-section flex flex-col gap-y-2 p-4 md:gap-y-4 md:p-6',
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
