import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { PortableText } from 'next-sanity';
import type React from 'react';
import { BlogCard } from '@/components/shared/BlogCard';
import { Bounded } from '@/components/shared/Bounded';
import { SanityPortableText } from '@/components/shared/SanityPortableText';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { formatDateUS, toTitleCase } from '@/lib/formatter';
import type { PageParamsProps } from '@/lib/types';
import { urlFor } from '@/sanity/lib/image';
import { sanityFetch } from '@/sanity/lib/live';
import { ALL_BLOGS_QUERY, BLOG_QUERY } from '@/sanity/lib/queries';

const getData = async ({ params }: PageParamsProps) => {
  const { data } = await sanityFetch({
    query: BLOG_QUERY,
    stega: false,
    perspective: 'published',
    params: await params,
  });

  return data;
};

export async function generateMetadata({
  params,
}: PageParamsProps): Promise<Metadata> {
  const data = await getData({ params });

  return {
    title: data?.seo?.title ?? '',
    description: data?.seo?.description ?? '',
    openGraph: {
      images: data?.seo?.imageUrl ? [data.seo.imageUrl] : undefined,
    },
  };
}

export async function generateStaticParams() {
  const { data: pages } = await sanityFetch({
    query: ALL_BLOGS_QUERY,
    stega: false,
    perspective: 'published',
  });

  return pages.map((page) => ({
    slug: page.slug,
  }));
}

const BlogDetailPage = async ({
  params,
}: PageParamsProps): Promise<React.JSX.Element> => {
  const data = await getData({ params });

  if (!data) return notFound();

  const {
    publishedAt,
    imageAlt,
    imageUrl,
    name,
    minRead,
    category,
    body,
    relatedBlogs,
  } = data;

  return (
    <Bounded as={'main'} size="md" isCentered spacing="md">
      {imageUrl && (
        <div className="overflow-hidden">
          <Image
            src={urlFor(imageUrl).format('webp').url()}
            alt={imageAlt ?? ''}
            width={1200}
            height={1200}
            loading="lazy"
            className="mx-auto w-fit max-w-200"
          />
        </div>
      )}

      <SectionTitle as="h1" size="sm" className="text-center">
        {toTitleCase(name as string)}
      </SectionTitle>

      <div className="flex items-center justify-center gap-4">
        <p className="rounded-lg border px-4 py-1">
          {toTitleCase(category as string)}
        </p>

        <p className="rounded-lg border px-4 py-1">{minRead} min Read</p>

        <p className="rounded-lg border px-4 py-1">
          {formatDateUS(publishedAt as string)}
        </p>
      </div>

      {body && (
        <div className="prose prose-sm md:prose-lg mx-auto">
          <PortableText value={body} components={SanityPortableText} />
        </div>
      )}

      <div className="space-y-6">
        <SectionTitle as="h2" size="sm">
          Related Blogs
        </SectionTitle>

        <div className="flex gap-x-4 overflow-x-auto md:gap-x-6">
          {relatedBlogs.map((blog) => (
            <BlogCard blog={blog} key={blog._id} className="w-100" />
          ))}
        </div>
      </div>
    </Bounded>
  );
};

export default BlogDetailPage;
