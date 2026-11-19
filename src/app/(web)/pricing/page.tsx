import { Bounded } from '@/components/shared/Bounded';
import { PricingCard } from '@/components/shared/PricingCard';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { sanityFetch } from '@/sanity/lib/live';
import { PRICING_PAGE_QUERY } from '@/sanity/lib/queries';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import React from 'react';

const getData = async () => {
  const { data } = await sanityFetch({
    query: PRICING_PAGE_QUERY,
    stega: false,
    perspective: 'published',
  });

  return data;
};

export async function generateMetadata(): Promise<Metadata> {
  const data = await getData();

  return {
    title: data.seo?.seoTitle ?? '',
    description: data.seo?.seoDescription ?? '',
  };
}

const PricingPage = async (): Promise<React.JSX.Element> => {
  const data = await getData();

  if (!data) return notFound();

  const { pricings } = data;

  return (
    <Bounded as="main" size="md" isCentered spacing="lg">
      <div className="flex flex-col gap-y-4 text-center md:gap-y-6">
        <SectionTitle as="h1" size="md" className="text-secondary">
          Simple Pricing
        </SectionTitle>

        <div className="text-center">
          <p>Plant the seed for free.</p>
          <p>
            Chat with Haru every day on the Free plan. Need more conversations
            as you grow? Basic and Pro are coming soon.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-y-4 md:flex-row md:justify-between md:gap-x-6">
        {pricings.map((p) => (
          <PricingCard pricing={p} key={p._id} />
        ))}
      </div>
    </Bounded>
  );
};

export default PricingPage;
