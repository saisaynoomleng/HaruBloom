'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import type React from 'react';
import { useEffect, useState } from 'react';
import { Bounded } from '@/components/shared/Bounded';
import { FilterByFilter } from '@/components/shared/FilterByFilter';
import { OrderByFilter } from '@/components/shared/OrderByFilter';
import { ResetFilterButton } from '@/components/shared/ResetFilterButton';
import { SummariesSkeleton } from '@/components/shared/Skeletons';
import { Button } from '@/components/ui/button';
import { UserDashboardHero } from '@/components/user/UserDashboardHero';
import { useGetAllSummaries } from '@/hooks/user/summaries.hook';
import { parseBoolean } from '@/lib/helper';
import type { FilterList } from '@/lib/types';
import { SummaryCard } from './_components/SummaryCard';

const SORTBY_DATE_LIST: FilterList[] = [
  { title: 'Latest', searchParams: 'desc' },
  { title: 'Oldest', searchParams: 'asc' },
];

const FEATURED_LIST: FilterList[] = [
  { title: 'Only Featured Summaries', searchParams: 'true' },
  { title: 'Only Non-Fatured Summaries', searchParams: 'false' },
];

const UserSessionSummariesPage = (): React.JSX.Element => {
  const searchParams = useSearchParams();
  const [limit, setLimit] = useState<number>(10);

  const sortByDate = searchParams.get('sortByDate') as 'asc' | 'desc';
  const isFeatured = parseBoolean(searchParams.get('isFeatured'));

  const { data, isPending, isError, refetch } = useGetAllSummaries({
    sortByDate,
    isFeatured,
    limit,
  });

  useEffect(() => {
    setLimit(10);
  }, [sortByDate, isFeatured]);

  return (
    <Bounded as={'main'} size="md" isCentered spacing="sm">
      <UserDashboardHero
        title="Summaries"
        eyebrow="Keep what matters, close."
        body1="Every conversation holds something worth remembering. Summaries bring your chats together into a clear overview, highlighting the important points and ideas worth revisiting."
        body2="Explore key takeaways, discover suggested further readings to deepen your understanding, and feature the summaries you want to keep close. Your conversations become a growing collection of knowledge you can return to anytime."
      />

      <div className="flex flex-wrap items-center justify-between">
        <div className="flex flex-wrap items-center gap-x-2">
          <FilterByFilter
            name="Filter by Featured"
            filterList={FEATURED_LIST}
            filterBy="isFeatured"
          />
          <ResetFilterButton />
        </div>

        <OrderByFilter
          orderList={SORTBY_DATE_LIST}
          name="sort by date"
          orderBy="sortByDate"
        />
      </div>

      <div className="">
        {isPending ? (
          <SummariesSkeleton />
        ) : isError ? (
          <div className="dashboard-empty-state">
            <p>Error loading summaries.</p>
            <Button onClick={() => refetch()}>Try again</Button>
          </div>
        ) : data.rows.length === 0 ? (
          <div className="dashboard-empty-state">
            <p>You have no summary yet, create one?</p>
            <Button asChild variant={'link'} className="w-fit">
              <Link href={'/chat'}>Go to chat</Link>
            </Button>
          </div>
        ) : (
          <div className="grid gap-y-4 md:grid-cols-2 md:gap-x-4">
            {data.rows.map((row) => (
              <SummaryCard key={row.id} {...row} />
            ))}
          </div>
        )}
      </div>
    </Bounded>
  );
};

export default UserSessionSummariesPage;
