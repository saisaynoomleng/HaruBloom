'use client';

import { Bounded } from '@/components/shared/Bounded';
import { FilterByFilter } from '@/components/shared/FilterByFilter';
import { OrderByFilter } from '@/components/shared/OrderByFilter';
import { ResetFilterButton } from '@/components/shared/ResetFilterButton';
import { TagFilter } from '@/components/shared/TagFilter';
import { UserDashboardHero } from '@/components/user/UserDashboardHero';
import type { FilterList } from '@/lib/types';
import { useSearchParams } from 'next/navigation';
import React from 'react';

const UserFlashCardsPage = (): React.JSX.Element => {
  const searchParams = useSearchParams();

  const filterBy = searchParams.get('filterBy');
  const tag = searchParams.get('tag');
  const orderBy = searchParams.get('orderBy');

  const hasFilters = filterBy || tag || orderBy;

  const filterList: FilterList[] = [
    { title: 'Free Conversation', searchParams: 'free_conversation' },
    { title: 'Grammar', searchParams: 'grammar' },
    { title: 'Role Play', searchParams: 'role_play' },
    { title: 'Test Prep', searchParams: 'test_prep' },
    { title: 'Vocabulary', searchParams: 'vocabulary' },
  ];

  const orderList: FilterList[] = [
    { title: 'Latest', searchParams: 'desc' },
    { title: 'Oldest', searchParams: 'asc' },
  ];

  return (
    <Bounded as={'main'} size="md" isCentered spacing="sm">
      <UserDashboardHero
        title="Flashcards"
        eyebrow="Little things worth remembering."
        body1="Turn your conversations into something you can learn from. Create flashcards from your chats and keep the important ideas close at hand."
        body2={`Review your flashcards, revisit concepts, and strengthen your understanding one card at a time. Keep the knowledge you've gained from every conversation.`}
      />

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-x-1">
          <FilterByFilter filterList={filterList} />
          <TagFilter />
          {hasFilters && <ResetFilterButton />}
        </div>

        <OrderByFilter orderList={orderList} />
      </div>
    </Bounded>
  );
};

export default UserFlashCardsPage;
