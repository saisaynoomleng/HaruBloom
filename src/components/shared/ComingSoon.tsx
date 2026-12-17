import { clsx, twMerge } from 'cn';
import Image from 'next/image';
import Link from 'next/link';
import type React from 'react';
import { createNewsletter } from '@/actions/marketing/newsletters.action';
import { NewsletterForm } from '../forms/NewsletterForm';
import { Button } from '../ui/button';
import { Bounded } from './Bounded';

type ComingSoonProps = {
  className?: string;
};

export const ComingSoon = ({
  className,
}: ComingSoonProps): React.JSX.Element => {
  return (
    <Bounded
      as={'main'}
      className={twMerge(
        clsx(
          'flex min-h-dvh flex-col items-center justify-center gap-y-4 text-center',
          className,
        ),
      )}
    >
      <p className="text-fs-500 md:text-fs-600">
        This page is currently in our canvas.
      </p>

      <Button asChild>
        <Link href="/">Go to Home!</Link>
      </Button>

      <NewsletterForm action={createNewsletter} className="md:w-100" />

      <div className="relative aspect-square h-100 w-100">
        <Image
          src={'/coming-soon.svg'}
          alt="a lady picking up a flower pot"
          fill
          priority
          sizes="(max-width: 400px) 64vw"
        />
      </div>
    </Bounded>
  );
};
