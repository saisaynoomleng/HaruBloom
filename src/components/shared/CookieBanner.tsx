'use client';

import { clsx, twMerge } from 'cn';
import Link from 'next/link';
import type React from 'react';
import { FaInfoCircle } from 'react-icons/fa';
import {
  handleAllConsentCookie,
  handleOnlyEssentialsConsentCookie,
} from '@/actions/handleConsentCookie';
import { Button } from '../ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../ui/card';
import { Separator } from '../ui/separator';

type CookieBannerProps = {
  className?: string;
};

export const CookieBanner = ({
  className,
}: CookieBannerProps): React.JSX.Element => {
  return (
    <Card
      className={twMerge(
        clsx(
          'secondary-shadow fixed bottom-10 left-10 z-20 w-75 rounded-lg border-2 md:w-100',
          className,
        ),
      )}
    >
      <CardHeader>
        <CardTitle>A little cookie magic! 🍪</CardTitle>
        <CardDescription>
          We use cookies to make HaruBloom bloom a little brighter! 🌸 They help
          us keep things running smoothly and give you a better experience.
          Curious about how we use them? Check out our{' '}
          <Link href="/company/privacy-policy" className="text-accent">
            Privacy Policy
          </Link>
          !
          <span className="flex items-center gap-x-1">
            <FaInfoCircle aria-hidden className="text-accent" />
            You can adjust the setting later in the footer.
          </span>
        </CardDescription>
      </CardHeader>

      <Separator />

      <CardFooter className="flex justify-around gap-x-2 md:justify-end md:px-2">
        <form action={handleOnlyEssentialsConsentCookie}>
          <Button type="submit" variant="link">
            Only Essentials
          </Button>
        </form>
        <form action={handleAllConsentCookie}>
          <Button type="submit">Accept All Cookies</Button>
        </form>
      </CardFooter>
    </Card>
  );
};
