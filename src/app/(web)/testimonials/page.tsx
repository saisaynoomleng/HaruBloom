import { Bounded } from '@/components/shared/Bounded';
import { ComingSoon } from '@/components/shared/ComingSoon';
import { sanityFetch } from '@/sanity/lib/live';
import { TESTIMONIAL_PAGE_QUERY } from '@/sanity/lib/queries';
import type { Metadata } from 'next';
import React from 'react';

const getData = async () => {
  const { data } = await sanityFetch({
    query: TESTIMONIAL_PAGE_QUERY,
    perspective: 'published',
    stega: false,
  });

  return data;
};

export async function generateMetadata(): Promise<Metadata> {
  const data = await getData();

  return {
    title: data.seo?.title ?? '',
    description: data.seo?.description ?? '',
  };
}

const TestimonialsPage = () => {
  return <ComingSoon />;
};

export default TestimonialsPage;
