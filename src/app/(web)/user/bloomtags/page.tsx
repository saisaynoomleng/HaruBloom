'use client';

import { CreateBloomTagForm } from '@/components/forms/user/tags/CreateBloomTagForm';
import { EditBloomTagForm } from '@/components/forms/user/tags/EditBloomTagForm';
import { Bounded } from '@/components/shared/Bounded';
import { Loading } from '@/components/shared/Loading';
import { OrderByFilter } from '@/components/shared/OrderByFilter';
import { ResetFilterButton } from '@/components/shared/ResetFilterButton';
import { BloomtagsSkeleton } from '@/components/shared/Skeletons';
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTrigger,
  AlertDialogTitle,
  AlertDialogDescription,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { UserDashboardHero } from '@/components/user/UserDashboardHero';
import {
  useCreateBloomtag,
  useDeleteBloomtag,
  useEditBloomtag,
  useGetAllBloomtags,
} from '@/hooks/user/bloomtags.hook';
import { formatDateUS } from '@/lib/formatter';
import type { FilterList } from '@/lib/types';
import { useSearchParams } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { FaTrashAlt } from 'react-icons/fa';

const BloomTagsPage = (): React.JSX.Element => {
  const searchParams = useSearchParams();

  const createAction = useCreateBloomtag();
  const deleteAction = useDeleteBloomtag();
  const eidtAction = useEditBloomtag();

  const sortBy = searchParams.get('sortBy') as 'asc' | 'desc';
  const orderBy = searchParams.get('orderBy') as 'asc' | 'desc';

  const [limit, setLimit] = useState<number>(12);

  const { data, isPending, isError, refetch, isFetching } = useGetAllBloomtags({
    orderBy,
    sortBy,
    limit,
  });

  useEffect(() => {
    setLimit(12);
  }, [sortBy, orderBy]);

  const tags = data && data.rows;

  const hasFilters = Boolean(sortBy || orderBy);

  const orderList: FilterList[] = [
    { title: 'Latest', searchParams: 'desc' },
    { title: 'Oldest', searchParams: 'asc' },
  ];

  const sortList: FilterList[] = [
    { title: 'A to Z', searchParams: 'asc' },
    { title: 'Z to A', searchParams: 'desc' },
  ];

  return (
    <Bounded as={'main'} size="md" spacing="lg">
      <UserDashboardHero
        title="Bloom Tags"
        eyebrow="Give everything its place."
        body1="Bloomtags helps you organize your Harubloom experience your way. Create your own tags with custom names and colors, then use them to categorize your conversations, summaries, flashcards, and more."
        body2=" Add tags to the things you want to organize, then filter your content by tag whenever you need it. Create your own little system to keep everything organized and easy to find."
      />

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-x-1">
          <OrderByFilter
            name="Sort By Name"
            orderList={sortList}
            orderBy="sortBy"
          />
          {hasFilters && <ResetFilterButton />}
        </div>

        <OrderByFilter orderList={orderList} />
      </div>

      <div className="space-y-4">
        <CreateBloomTagForm
          action={async (data) => createAction.mutateAsync(data)}
        />

        <div className="grid gap-y-4 md:grid-cols-3 md:gap-x-4 lg:grid-cols-4">
          {isPending ? (
            <BloomtagsSkeleton />
          ) : isError ? (
            <div className="col-span-full space-y-2 place-self-center text-center">
              <p>Error loading Bloomtags</p>
              <Button onClick={() => refetch()}>Try again</Button>
            </div>
          ) : tags?.length === 0 ? (
            <p className="col-span-full text-center">
              There are no tags yet, create one to track your progress!
            </p>
          ) : (
            tags?.map((tag) => (
              <div
                key={tag.id}
                style={{ borderColor: tag.colorCode }}
                className="p flex flex-col gap-y-2 rounded-lg border-2 p-2"
              >
                <p>{tag.name}</p>

                <div className="flex items-center gap-x-2">
                  <p>Color Tag: </p>
                  <div className="rounded-full border p-1">
                    <div
                      className="h-5 w-5 rounded-full"
                      style={{ backgroundColor: tag.colorCode }}
                    />
                  </div>
                </div>

                <p>
                  Created On: <span>{formatDateUS(tag.createdAt)}</span>
                </p>

                <div className="flex items-center justify-end gap-x-2">
                  <EditBloomTagForm
                    action={async (data) => eidtAction.mutateAsync(data)}
                    tag={{
                      id: tag.id,
                      name: tag.name,
                      colorCode: tag.colorCode,
                    }}
                  />

                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant={'destructive'}>
                        <span>
                          <FaTrashAlt aria-hidden />
                        </span>
                        <span className="sr-only">Delete tag</span>
                      </Button>
                    </AlertDialogTrigger>

                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>
                          Are you sure to delete this tag?
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                          This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>

                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <Button
                          variant={'destructive'}
                          onClick={async () => deleteAction.mutateAsync(tag.id)}
                        >
                          Delete
                        </Button>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            ))
          )}

          {Boolean(data?.hasMore) && (
            <Button
              onClick={() => setLimit((prev) => prev + 4)}
              className="col-span-full"
              disabled={isFetching}
            >
              {isFetching ? <Loading /> : 'Load more'}
            </Button>
          )}
        </div>
      </div>
    </Bounded>
  );
};

export default BloomTagsPage;
