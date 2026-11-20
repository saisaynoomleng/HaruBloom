import { Bounded } from '@/components/shared/Bounded';
import { sanityFetch } from '@/sanity/lib/live';
import { BLOOM_PAGE_QUERY } from '@/sanity/lib/queries';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import React from 'react';
import { BloomHero } from './_sections/Hero';
import { BloomChatForm } from './_sections/ChatForm';
import { BloomModeExplanation } from './_sections/ModeExplanation';
import { sleep } from '@/lib/helper';

const getData = async () => {
  const { data } = await sanityFetch({
    query: BLOOM_PAGE_QUERY,
    stega: false,
    perspective: 'published',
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

const BloomPage = async (): Promise<React.JSX.Element> => {
  const data = await getData();

  if (!data) return notFound();

  const { learningModes, correctionStyles, steps } = data;

  await sleep();

  return (
    <Bounded as={'main'} size="md" isCentered spacing="lg">
      <BloomHero steps={steps} />
      <BloomChatForm data={{ learningModes, correctionStyles }} />
      <BloomModeExplanation data={{ learningModes, correctionStyles }} />
    </Bounded>
  );
};

export default BloomPage;
