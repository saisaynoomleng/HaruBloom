import type { ALL_PRICING_QUERY_RESULT } from '@/sanity/lib/types';
import type React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../ui/card';
import { clsx, twMerge } from 'cn';
import { formatPriceInUSD, toTitleCase } from '@/lib/formatter';
import { Separator } from '../ui/separator';
import { Button } from '../ui/button';
import Link from 'next/link';

type PricingCardProps = {
  className?: string;
  pricing: NonNullable<ALL_PRICING_QUERY_RESULT>[number];
};

export const PricingCard = ({
  className,
  pricing,
}: PricingCardProps): React.JSX.Element | null => {
  if (!pricing) return null;

  const { price, features, name, isFeatured, excerpt } = pricing;

  const formatPrice = price === 0 ? '$0' : formatPriceInUSD(price as number);

  return (
    <Card
      className={twMerge(
        clsx(
          'accent-shadow min-w-75 rounded-lg border-4 md:min-w-100',
          isFeatured && 'border-secondary primary-shadow',
          className,
        ),
      )}
    >
      <CardHeader>
        <CardTitle className="font-header text-fs-500 md:text-fs-600 flex items-center justify-between font-bold">
          <span data-testid="title">{toTitleCase(name as string)}</span>
          <span data-testid="price">{formatPrice}</span>
        </CardTitle>
        <CardDescription>{excerpt}</CardDescription>
      </CardHeader>

      <Separator />

      <CardContent>
        <ul className="list-inside list-disc">
          {features?.map((feature) => (
            <li
              key={feature}
              className="marker:text-accent"
              data-testid="feature"
            >
              {feature}
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter className="mt-auto">
        <Button asChild className="w-full">
          {name?.toLowerCase() === 'free' ? (
            <Link href="/sign-in">Get Started!</Link>
          ) : (
            <Link href={`/checkout?type=${name?.toLowerCase()}`}>
              Subscribe!
            </Link>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
};
