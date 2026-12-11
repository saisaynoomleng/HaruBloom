'use client';

import { useGetUserTags } from '@/hooks/user/bloomtags.hook';
import type React from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { Button } from '../ui/button';
import { replaceDash, replaceUnderscore, toTitleCase } from '@/lib/formatter';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { twMerge } from 'cn';
import { IoIosArrowDropdown } from 'react-icons/io';

type TagFilterProps = {
  className?: string;
};

export const TagFilter = ({ className }: TagFilterProps): React.JSX.Element => {
  const { data: tags = [] } = useGetUserTags();
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const handleFilter = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    params.set('tag', value);

    return router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant={'filter'} className={twMerge(className)}>
          <span>Bloom Tags</span>
          <span>
            <IoIosArrowDropdown aria-hidden />
          </span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent>
        {tags.length > 0
          ? tags.map((tag) => (
              <DropdownMenuItem
                key={tag.id}
                onClick={() => handleFilter(tag.id)}
              >
                {toTitleCase(replaceUnderscore(replaceDash(tag.name)))}
              </DropdownMenuItem>
            ))
          : null}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
