import { clsx, twMerge } from 'cn';
import type React from 'react';
import { TbFlowerFilled } from 'react-icons/tb';
import { toTitleCase } from '@/lib/formatter';
import { SectionTitle } from '../shared/SectionTitle';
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
        <CardTitle className="font-header text-fs-500 md:text-fs-600 first-letter:test-fs-600 first-letter:md:text-fs-700 first-letter:decoration-accent first-letter:underline">
          {toTitleCase(title)}
        </CardTitle>
        <CardDescription className="text-fs-500 md:text-fs-600">
          {toTitleCase(eyebrow)}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-2">
        <ul className="flower-list">
          <li>{body1}</li>
          <li>{body2}</li>
        </ul>
      </CardContent>
    </Card>
  );
};
