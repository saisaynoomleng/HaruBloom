import { clsx, twMerge } from 'cn';
import type React from 'react';
import { BlogCard } from '@/components/shared/BlogCard';
import { Bounded } from '@/components/shared/Bounded';
import type { BLOG_PAGE_QUERY_RESULT } from '@/sanity/lib/types';

type BlogContainerProps = {
  className?: string;
  blogs: NonNullable<BLOG_PAGE_QUERY_RESULT>['blogsNewest'];
};

const BlogContainer = ({
  className,
  blogs,
}: BlogContainerProps): React.JSX.Element | null => {
  if (!blogs) return null;

  return (
    <Bounded
      className={twMerge(
        clsx(
          'grid gap-6 max-md:px-0! md:grid-cols-2 lg:grid-cols-3',
          className,
        ),
      )}
    >
      {blogs.map((blog) => (
        <BlogCard key={blog._id} blog={blog} />
      ))}
    </Bounded>
  );
};

export default BlogContainer;
