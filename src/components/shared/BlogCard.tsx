import type { ALL_BLOGS_QUERY_RESULT } from '@/sanity/lib/types';
import type React from 'react';
import { clsx, twMerge } from 'cn';
import Image from 'next/image';
import { urlFor } from '@/sanity/lib/image';
import { formatDateUS } from '@/lib/formatter';
import { Button } from '../ui/button';
import Link from 'next/link';
import { BsArrowUpRight } from 'react-icons/bs';

type BlogCardProps = {
  className?: string;
  blog: NonNullable<ALL_BLOGS_QUERY_RESULT>[number];
};

export const BlogCard = ({
  className,
  blog,
}: BlogCardProps): React.JSX.Element | null => {
  if (!blog) return null;

  const {
    name,
    slug,
    minRead,
    category,
    excerpt,
    imageAlt,
    imageUrl,
    publishedAt,
  } = blog;

  return (
    <div className={twMerge(clsx('flex flex-col gap-y-2', className))}>
      <div className="relative">
        {imageUrl && (
          <Image
            src={urlFor(imageUrl).format('webp').url()}
            alt={imageAlt ?? ''}
            width={400}
            height={400}
            className="mx-auto min-w-full rounded-lg"
          />
        )}
      </div>

      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <div className="text-fs-300 flex gap-x-1">
            <p className="rounded-lg border p-1">{category}</p>
            <p className="rounded-lg border p-1">{minRead} mins read</p>
          </div>

          {publishedAt && <p>{formatDateUS(publishedAt)}</p>}
        </div>

        <p className="text-fs-500!" data-testid="title">
          {name}
        </p>
        <p data-testid="excerpt">{excerpt}</p>
      </div>

      <Button asChild className="group self-end" variant={'link'}>
        <Link href={`/blogs/${slug}`}>
          <span>Read more</span>
          <span className="transition-transform duration-200 ease-in-out group-hover:rotate-45">
            <BsArrowUpRight aria-hidden />
          </span>
        </Link>
      </Button>
    </div>
  );
};
