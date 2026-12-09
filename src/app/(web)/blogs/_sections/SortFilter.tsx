'use client';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { twMerge } from 'cn';
import { usePathname, useSearchParams } from 'next/navigation';
import { useRouter } from 'next/navigation';
import { IoIosArrowDropdown } from 'react-icons/io';

export const SortFilter = ({ className }: { className?: string }) => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const handleSort = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    params.set('sort', value);

    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild className={twMerge(className)}>
        <Button variant="filter">
          <span>Sort By</span>
          <span>
            <IoIosArrowDropdown aria-hidden />
          </span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent>
        <DropdownMenuItem onClick={() => handleSort('latest')}>
          Latest
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleSort('oldest')}>
          Oldest
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
