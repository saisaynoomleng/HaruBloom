'use client';

import type React from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { Button } from '../ui/button';
import { IoIosArrowDropdown } from 'react-icons/io';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

type OrderByFilterProps = {
  className?: string;
};

export const OrderByFilter = ({
  className,
}: OrderByFilterProps): React.JSX.Element => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();

  const handleOrder = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    params.set('orderBy', value);

    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="filter">
          <span>Sort By</span>
          <span>
            <IoIosArrowDropdown aria-hidden />
          </span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuItem onClick={() => handleOrder('desc')}>
            Latest
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleOrder('asc')}>
            Oldest
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
