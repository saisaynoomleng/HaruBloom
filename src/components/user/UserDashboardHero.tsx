import { clsx, twMerge } from 'cn';
import type React from 'react';
import { SectionTitle } from '../shared/SectionTitle';
import { toTitleCase } from '@/lib/formatter';
import { TbFlowerFilled } from 'react-icons/tb';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../ui/card';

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
    <Card
      className={twMerge(
        clsx('dashboard-section flex flex-col gap-y-2 md:gap-y-4', className),
      )}
    >
      <CardHeader>
        <CardTitle className="font-header text-fs-500">
          {toTitleCase(title)}
        </CardTitle>
        <CardDescription className="text-fs-500 md:text-fs-600">
          {toTitleCase(eyebrow)}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-2">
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
      </CardContent>
    </Card>
  );
};
