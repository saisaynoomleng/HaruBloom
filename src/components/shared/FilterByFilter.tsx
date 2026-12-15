'use client';

import { twMerge } from 'cn';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import type React from 'react';
import { IoIosArrowDropdown } from 'react-icons/io';
import { toTitleCase } from '@/lib/formatter';
import type { FilterByFilterList } from '@/lib/types';
import { Button } from '../ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';

type FilterByFilterProps = {
  name?: string;
  filterList: FilterByFilterList[];
  className?: string;
  filterBy?: string;
};

export const FilterByFilter = ({
  className,
  name = 'Filter By',
  filterList,
  filterBy = 'filterBy',
}: FilterByFilterProps): React.JSX.Element => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const handleFilter = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    params.set(filterBy, value);

    return router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild className={twMerge(className)}>
        <Button variant="filter">
          <span>{toTitleCase(name)}</span>
          <span>
            <IoIosArrowDropdown aria-hidden />
          </span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent>
        <DropdownMenuGroup>
          {filterList.map((list, i) => (
            <DropdownMenuItem
              key={i}
              onSelect={() => handleFilter(list.searchParams)}
            >
              {list.title}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
