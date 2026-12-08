'use client';

import { CreateBloomlistForm } from '@/components/forms/user/bloomlist/CreateBloomlistForm';
import { Bounded } from '@/components/shared/Bounded';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { SortFilter } from '@/components/shared/SortFilter';
import { useCreateBloomlist } from '@/hooks/user/bloomlists.hook';
import { clsx, twMerge } from 'cn';
import type React from 'react';

type BloomlistProps = {
  className?: string;
};

export const Bloomlist = ({ className }: BloomlistProps): React.JSX.Element => {
  const createAction = useCreateBloomlist();

  return (
    <Bounded
      spacing="md"
      className={twMerge(clsx('dashboard-section px-8! md:px-6', className))}
    >
      <div className="flex items-center justify-between">
        <SectionTitle as="h2" size="sm">
          Lists
        </SectionTitle>

        <CreateBloomlistForm
          action={async (data) => await createAction.mutateAsync(data)}
        />
      </div>

      <SortFilter />

      <div className="flex flex-col gap-y-4"></div>
    </Bounded>
  );
};
