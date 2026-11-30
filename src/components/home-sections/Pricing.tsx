import type { HOME_PAGE_QUERY_RESULT } from '@/sanity/lib/types';
import type React from 'react';
import { Bounded } from '../shared/Bounded';
import { SectionTitle } from '../shared/SectionTitle';
import { PricingCard } from '../shared/PricingCard';
import { AnimateSlideIn, AnimateSlideInGroup } from '../animations';

type HomePricingProps = {
  pricing: NonNullable<HOME_PAGE_QUERY_RESULT>['pricing'];
};

export const HomePricing = ({
  pricing,
}: HomePricingProps): React.JSX.Element | null => {
  if (!pricing) return null;

  return (
    <Bounded className="max-md:px-0" spacing="md">
      <AnimateSlideIn direction="top">
        <SectionTitle as="h2" size="md" className="text-center">
          Pricing
        </SectionTitle>
      </AnimateSlideIn>

      <AnimateSlideInGroup
        direction="bottom"
        className="flex flex-col gap-y-4 md:flex-row md:justify-between md:gap-x-6"
      >
        {pricing.map((p) => (
          <PricingCard key={p._id} pricing={p} className="flex-1" />
        ))}
      </AnimateSlideInGroup>
    </Bounded>
  );
};
