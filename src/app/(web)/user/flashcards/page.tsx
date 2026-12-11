'use client';

import { Bounded } from '@/components/shared/Bounded';
import { FilterByFilter } from '@/components/shared/FilterByFilter';
import { OrderByFilter } from '@/components/shared/OrderByFilter';
import { ResetFilterButton } from '@/components/shared/ResetFilterButton';
import { FlashcardsSkeleton } from '@/components/shared/Skeletons';
import { TagFilter } from '@/components/shared/TagFilter';
import { Button } from '@/components/ui/button';
import { UserDashboardHero } from '@/components/user/UserDashboardHero';
import { useGetAllFlashcards } from '@/hooks/user/flashcard.hook';
import type { ChatDifficulty, FilterList } from '@/lib/types';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import React, { useState } from 'react';

const DIFFICULTY_LIST: FilterList[] = [
  { title: 'Beginner', searchParams: 'beginner' },
  { title: 'Intermediate', searchParams: 'intermediate' },
  { title: 'Advanced', searchParams: 'advanced' },
];

const ORDER_LIST: FilterList[] = [
  { title: 'Latest', searchParams: 'desc' },
  { title: 'Oldest', searchParams: 'asc' },
];

const UserFlashCardsPage = (): React.JSX.Element => {
  const searchParams = useSearchParams();
  const [limit, setLimit] = useState<number>(12);

  const orderBy = searchParams.get('orderBy') as 'desc' | 'asc';
  const tag = searchParams.get('tag') ?? undefined;
  const difficulty = searchParams.get('difficulty') as ChatDifficulty;

  const hasFilters = Boolean(orderBy || tag || difficulty);

  const { data, isPending, isError, refetch, isFetching } = useGetAllFlashcards(
    { orderBy, tag, limit, difficulty },
  );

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
          <FilterByFilter
            name="filter by difficulty"
            filterList={DIFFICULTY_LIST}
          />
          <TagFilter />
          {hasFilters && <ResetFilterButton />}
        </div>

        <OrderByFilter orderList={ORDER_LIST} />
      </div>

      <div className="grid gap-y-4 md:grid-cols-3 md:gap-x-4 lg:grid-cols-4">
        {isPending ? (
          <FlashcardsSkeleton />
        ) : isError ? (
          <div className="col-span-full">
            <p>Error loading flashcards.</p>
            <Button onClick={() => refetch()}>Try again</Button>
          </div>
        ) : data.rows && data.rows.length === 0 ? (
          <div className="col-span-full">
            <p className="col-span-full">
              There are no flashcards yet, create one!
            </p>
            <Button asChild>
              <Link href={'/chat'}>Go to chat</Link>
            </Button>
          </div>
        ) : (
          data.rows.map((row) => (
            <div key={row.id} className="border">
              <p>{row.question}</p>
              <p className="prose prose-sm w-full">{row.answer}</p>
              <p>{row.difficulty}</p>
              <p>{row.isFeatured ? 'yes' : 'no'}</p>
            </div>
          ))
        )}
      </div>
    </Bounded>
  );
};

export default UserFlashCardsPage;
