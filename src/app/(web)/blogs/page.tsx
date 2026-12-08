import { Bounded } from '@/components/shared/Bounded';
import Image from 'next/image';
import { CategoryFilter } from './_sections/CategoryFilter';
import { sanityFetch } from '@/sanity/lib/live';
import { BLOG_PAGE_QUERY } from '@/sanity/lib/queries';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SortFilter } from '../../../components/shared/SortFilter';
import BlogContainer from './_sections/BlogContainer';

type SearchParamsProps = {
  searchParams: Promise<{ sort?: string; category?: string }>;
};

const getData = async ({ searchParams }: SearchParamsProps) => {
  const { category } = await searchParams;

  const { data } = await sanityFetch({
    query: BLOG_PAGE_QUERY,
    stega: false,
    perspective: 'published',
    params: { category: category ?? null },
  });

  return data;
};

export async function generateMetadata({
  searchParams,
}: SearchParamsProps): Promise<Metadata> {
  const data = await getData({ searchParams });

  return {
    title: data.seo?.title ?? '',
    description: data.seo?.description ?? '',
  };
}

const BlogsPage = async ({ searchParams }: SearchParamsProps) => {
  const { sort } = await searchParams;
  const data = await getData({ searchParams });

  if (!data) return notFound();

  const { categories, blogsNewest, blogsOldest } = data;

  return (
    <Bounded as={'main'} size="md" isCentered spacing="lg">
      <div className="grid gap-6 md:grid-cols-2 md:place-items-center">
        <div className="space-y-4">
          <p className="text-fs-600 md:text-fs-900">
            Grow your English, one post at a time 🌱
          </p>
          <p>
            Tips, stories and study guides to help you bloom from beginner to
            confident speaker.
          </p>
        </div>

        <div className="overflow-hidden">
          <Image
            src={'/blog.svg'}
            alt="woman sitting and reading"
            width={800}
            height={800}
            className="mx-auto min-w-full"
            loading="lazy"
          />
        </div>
      </div>

      <div className="flex items-center justify-between gap-x-4 md:justify-end">
        <CategoryFilter categories={categories} />
        <SortFilter />
      </div>

      <BlogContainer blogs={sort === 'latest' ? blogsNewest : blogsOldest} />
    </Bounded>
  );
};

export default BlogsPage;
