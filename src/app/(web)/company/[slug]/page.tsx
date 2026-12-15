import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PortableText } from 'next-sanity';
import type React from 'react';
import { Bounded } from '@/components/shared/Bounded';
import { SanityPortableText } from '@/components/shared/SanityPortableText';
import type { PageParamsProps } from '@/lib/types';
import { sanityFetch } from '@/sanity/lib/live';
import { ALL_COMPANY_PAGES, COMPANY_PAGE_QUERY } from '@/sanity/lib/queries';

const getPageData = async ({ params }: PageParamsProps) => {
  const { data } = await sanityFetch({
    query: COMPANY_PAGE_QUERY,
    stega: false,
    perspective: 'published',
    params: await params,
  });

  return data;
};

export async function generateMetadata({
  params,
}: PageParamsProps): Promise<Metadata> {
  const data = await getPageData({ params });

  return {
    title: data?.seoTitle ?? '',
    description: data?.seoDescription ?? '',
  };
}

export async function generateStaticParams() {
  const { data: pages } = await sanityFetch({
    query: ALL_COMPANY_PAGES,
    stega: false,
    perspective: 'published',
  });

  return pages.map((page) => ({
    slug: page.slug,
  }));
}

const CompanyPage = async ({
  params,
}: PageParamsProps): Promise<React.JSX.Element> => {
  const data = await getPageData({ params });

  if (!data) return notFound();

  return (
    <Bounded as="main" isCentered size="md">
      {data.body && (
        <div className="prose prose-sm min-w-full">
          <PortableText value={data.body} components={SanityPortableText} />
        </div>
      )}
    </Bounded>
  );
};

export default CompanyPage;
