import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type React from 'react';
import { Bounded } from '@/components/shared/Bounded';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { sleep } from '@/lib/helper';
import { sanityFetch } from '@/sanity/lib/live';
import { FAQS_PAGE_QUERY } from '@/sanity/lib/queries';
import { FAQsTabs } from './_sections/FAQsTabs';

const getData = async () => {
  const { data } = await sanityFetch({
    query: FAQS_PAGE_QUERY,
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

const FAQsPage = async (): Promise<React.JSX.Element> => {
  const data = await getData();

  if (!data) return notFound();

  const { faqs } = data;

  return (
    <Bounded as={'main'} size="md" isCentered spacing="lg">
      <div className="space-y-4 text-center md:space-y-6">
        <SectionTitle as="h1" size="md">
          Got questions? We&apos;ve got answers
        </SectionTitle>
        <p>
          Everything you need to know about learning English with Haru, from
          your first chat to your IELTS prep. Can&apos;t find what you&apos;re
          looking for? Just ask us.
        </p>
      </div>

      <FAQsTabs faqs={faqs} />
    </Bounded>
  );
};

export default FAQsPage;
