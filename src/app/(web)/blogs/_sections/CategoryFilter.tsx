'use client';

import { clsx, twMerge } from 'cn';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import type React from 'react';
import { IoIosArrowDropdown } from 'react-icons/io';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { BLOG_PAGE_QUERY_RESULT } from '@/sanity/lib/types';

type CategoryFilterProps = {
  className?: string;
  categories: NonNullable<BLOG_PAGE_QUERY_RESULT>['categories'];
};

export const CategoryFilter = ({
  categories,
  className,
}: CategoryFilterProps): React.JSX.Element | null => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  if (!categories) return null;

  const handleCategoryFilter = (value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());

    if (value) params.set('category', value);
    else params.delete('category');

    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className={twMerge(clsx(className))} asChild>
        <Button variant="filter">
          <span>Filter By</span>
          <span>
            <IoIosArrowDropdown aria-hidden />
          </span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent>
        <DropdownMenuItem onClick={() => handleCategoryFilter(null)}>
          All
        </DropdownMenuItem>

        {categories.map((cat) => (
          <DropdownMenuItem
            key={cat._id}
            onClick={() => handleCategoryFilter(cat.slug as string)}
          >
            {cat.name}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
