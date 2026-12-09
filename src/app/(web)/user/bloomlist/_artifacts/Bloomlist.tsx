'use client';

import { CreateBloomlistForm } from '@/components/forms/user/bloomlist/CreateBloomlistForm';
import { Bounded } from '@/components/shared/Bounded';
import { OrderByFilter } from '@/components/shared/OrderByFilter';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { BloomlistSkeleton } from '@/components/shared/Skeletons';
import { Button } from '@/components/ui/button';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { UserBloomlistCard } from '@/components/user/UserBloomlistCard';
import {
  useCreateBloomlist,
  useDeleteBloomlist,
  useEditBloomlist,
  useGetBloomlists,
} from '@/hooks/user/bloomlists.hook';
import type { OrderByFilterList } from '@/lib/types';
import { clsx, twMerge } from 'cn';
import { useSearchParams } from 'next/navigation';
import type React from 'react';

type BloomlistProps = {
  className?: string;
};

export const Bloomlist = ({ className }: BloomlistProps): React.JSX.Element => {
  const searchParams = useSearchParams();
  const orderBy = searchParams.get('orderBy');

  const orderLists: OrderByFilterList[] = [
    { title: 'Latest', searchParams: 'desc' },
    { title: 'Oldest', searchParams: 'asc' },
  ];

  const {
    data: bloomlists,
    isPending,
    isError,
    refetch,
  } = useGetBloomlists(orderBy as 'asc' | 'desc');

  const createAction = useCreateBloomlist();
  const editAction = useEditBloomlist();
  const deleteAction = useDeleteBloomlist();

  return (
    <Bounded
      spacing="sm"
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

      <OrderByFilter orderLists={orderLists} />

      {isPending ? (
        <BloomlistSkeleton />
      ) : isError ? (
        <div className="flex flex-col items-center justify-center text-center">
          <p>Error getting the Bloomlists</p>
          <Button type="button" onClick={() => refetch()}>
            Reload
          </Button>
        </div>
      ) : bloomlists.length === 0 ? (
        <p>There are no Bloomlists yet, create one!</p>
      ) : (
        <ScrollArea className="flex h-95 flex-col gap-y-4">
          <ul className="flex flex-col gap-y-4 py-4 pr-8">
            {bloomlists.map((list) => (
              <li key={list.id}>
                <UserBloomlistCard
                  name={list.name}
                  createdAt={list.createdAt}
                  totalTodos={list.totalTodos}
                  id={list.id}
                  deleteAction={async (data) =>
                    await deleteAction.mutateAsync(data)
                  }
                  editAction={async (data) =>
                    await editAction.mutateAsync(data)
                  }
                />
              </li>
            ))}
          </ul>

          <ScrollBar />
        </ScrollArea>
      )}
    </Bounded>
  );
};
