'use client';

import { CreateBloomTagForm } from '@/components/forms/user/tags/CreateBloomTagForm';
import { Bounded } from '@/components/shared/Bounded';
import { OrderByFilter } from '@/components/shared/OrderByFilter';
import { ResetFilterButton } from '@/components/shared/ResetFilterButton';
import { UserDashboardHero } from '@/components/user/UserDashboardHero';
import { useCreateBloomtag } from '@/hooks/user/bloomtags.hook';
import type { FilterList } from '@/lib/types';
import { useSearchParams } from 'next/navigation';
import React from 'react';

const BloomTagsPage = (): React.JSX.Element => {
  const searchParams = useSearchParams();

  const createAction = useCreateBloomtag();

  const sortBy = searchParams.get('sortBy');
  const orderBy = searchParams.get('orderBy');

  const hasFilters = sortBy || orderBy;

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
      </div>
    </Bounded>
  );
};

export default BloomTagsPage;
