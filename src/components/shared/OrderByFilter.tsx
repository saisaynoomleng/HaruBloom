'use client';

import { twMerge } from 'cn';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import type React from 'react';
import { IoIosArrowDropdown } from 'react-icons/io';
import { toTitleCase } from '@/lib/formatter';
import type { FilterList } from '@/lib/types';
import { Button } from '../ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';

type OrderByFilterProps = {
  name?: string;
  className?: string;
  orderList: FilterList[];
  orderBy?: string;
};

export const OrderByFilter = ({
  className,
  orderList,
  name = 'Sort By Date',
  orderBy = 'orderBy',
}: OrderByFilterProps): React.JSX.Element => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();

  const handleOrder = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    params.set(orderBy, value);

    router.push(`${pathname}?${params.toString()}`, { scroll: false });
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
          {orderList.map((list, i) => (
            <DropdownMenuItem
              key={i}
              onSelect={() => handleOrder(list.searchParams)}
            >
              {toTitleCase(list.title)}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
