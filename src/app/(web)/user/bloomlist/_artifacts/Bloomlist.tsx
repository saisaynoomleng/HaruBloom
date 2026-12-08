'use client';

import { Bounded } from '@/components/shared/Bounded';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { SortFilter } from '@/components/shared/SortFilter';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { clsx, twMerge } from 'cn';
import type React from 'react';
import { FaPlus } from 'react-icons/fa6';

type BloomlistProps = {
  className?: string;
};

export const Bloomlist = ({ className }: BloomlistProps): React.JSX.Element => {
  return (
    <Bounded
      spacing="md"
      className={twMerge(clsx('dashboard-section px-8! md:px-6', className))}
    >
      <div className="flex items-center justify-between">
        <SectionTitle as="h2" size="sm">
          Lists
        </SectionTitle>

        <Dialog>
          <DialogTrigger asChild>
            <Button className="group">
              <span>
                <FaPlus
                  aria-hidden
                  className="duration-200 group-hover:rotate-180"
                />
              </span>
              <span>New List</span>
            </Button>
          </DialogTrigger>

          <DialogContent></DialogContent>
        </Dialog>
      </div>

      <SortFilter />

      <div className="flex flex-col gap-y-4"></div>
    </Bounded>
  );
};
