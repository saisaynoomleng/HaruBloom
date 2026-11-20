import type { CallToAction, Media } from '@/lib/types';
import type React from 'react';
import { Card, CardContent, CardFooter } from '../ui/card';
import Image from 'next/image';
import { clsx, twMerge } from 'cn';
import Link from 'next/link';
import { Button } from '../ui/button';

type StepCardProps = {
  className?: string;
  media: Media;
  step: number;
  hasShadow?: boolean;
  body: string;
  hasCTA?: boolean;
  callToAction?: CallToAction;
  stepTitle: string;
};

export const StepCard = ({
  className,
  media,
  step,
  hasCTA,
  callToAction,
  hasShadow = false,
  body,
  stepTitle,
}: StepCardProps): React.JSX.Element => {
  return (
    <Card
      className={twMerge(
        clsx('rounded-lg', hasShadow && 'accent-shadow border-2', className),
      )}
    >
      <CardContent>
        <div className="relative">
          <Image
            src={media.src}
            alt={media.alt}
            width={100}
            height={100}
            priority
            className="mx-auto min-w-full"
          />
        </div>

        <div className="flex flex-col items-center justify-center gap-y-2 text-center">
          <div className="flex items-center gap-x-2">
            <p className="rounded-sm border p-1">{`${String(step).padStart(2, '0')}`}</p>
            <p>{stepTitle}</p>
          </div>
          <p>{body}</p>
        </div>
      </CardContent>

      {hasCTA && callToAction && (
        <CardFooter className="mt-auto">
          <Button asChild className="w-full" size={'sm'}>
            <Link href={callToAction.href}>{callToAction.label}</Link>
          </Button>
        </CardFooter>
      )}
    </Card>
  );
};
