'use client';

import { Bounded } from '@/components/shared/Bounded';
import { FilterByFilter } from '@/components/shared/FilterByFilter';
import { OrderByFilter } from '@/components/shared/OrderByFilter';
import { ResetFilterButton } from '@/components/shared/ResetFilterButton';
import { TagFilter } from '@/components/shared/TagFilter';
import { UserDashboardHero } from '@/components/user/UserDashboardHero';
import { parseBoolean } from '@/lib/helper';
import type { FilterList } from '@/lib/types';
import { useSearchParams } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { useGetAllVocabulary } from './_hooks/useGetAllVocabulary';
import { VocabularySkeleton } from '@/components/shared/Skeletons';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { VocabularyCard } from './_components/VocabularyCard';
import { useCreateVocabulary } from './_hooks/useCreateVocabulary';
import { CreateVocabularyForm } from './_components/CreateVocabularyForm';

const SORT_LIST: FilterList[] = [
  { title: 'A to Z', searchParams: 'asc' },
  { title: 'Z to A', searchParams: 'desc' },
];

const SORT_DATE_LIST: FilterList[] = [
  { title: 'Lastest', searchParams: 'desc' },
  { title: 'Oldest', searchParams: 'asc' },
];

const FEATURED_LIST: FilterList[] = [
  { title: 'Only Featured Vocabulary', searchParams: 'true' },
  { title: 'Only Not-Featured Vocabulary', searchParams: 'false' },
];

const VocabLab = (): React.JSX.Element => {
  const searchParams = useSearchParams();
  const [limit, setLimit] = useState<number>(6);

  const sortAlphabet = searchParams.get('sortAlphabet') as 'desc' | 'asc';
  const sortDate = searchParams.get('sortDate') as 'asc' | 'desc';
  const isFeatured = parseBoolean(searchParams.get('isFeatured'));
  const tag = searchParams.get('tag') ?? '';

  const createAction = useCreateVocabulary();

  useEffect(() => {
    setLimit(6);
  }, [sortDate, isFeatured, tag, sortAlphabet]);

  const {
    data: vocabulary,
    isPending,
    isError,
    refetch,
  } = useGetAllVocabulary({
    limit,
    sortAlphabet,
    sortDate,
    isFeatured,
    tag,
  });

  return (
    <Bounded as={'main'} size="md" isCentered spacing="sm">
      <UserDashboardHero
        title="vocab lab"
        eyebrow="Every new word is a new possibility."
        body1="Vocab Lab is your personal vocabulary collection, where you can keep track of new words and expressions you discover while learning with Harubloom. Save vocabulary from your conversations with Haru or add words manually whenever you come across something worth remembering."
        body2={`Revisit saved words, explore their meanings, and build your vocabulary one word at a time. Keep everything you've learned in one place and turn new discoveries into words you confidently use.`}
      />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-x-2">
          <FilterByFilter
            name="Filter By Featured"
            filterList={FEATURED_LIST}
            filterBy="isFeatured"
          />
          <TagFilter />
          <ResetFilterButton />
        </div>

        <div className="flex flex-wrap gap-x-2">
          <OrderByFilter
            name="Sort by Date"
            orderList={SORT_DATE_LIST}
            orderBy="sortDate"
          />
          <OrderByFilter
            name="Sort By Alphabets"
            orderList={SORT_LIST}
            orderBy="sortAlphabet"
          />
        </div>
      </div>

      <CreateVocabularyForm
        action={async (data) => createAction.mutateAsync(data)}
      />

      {isPending ? (
        <VocabularySkeleton />
      ) : isError ? (
        <Card>
          <CardContent>
            <div className="flex flex-col items-center justify-center gap-y-4">
              <p>Erorr loading Vocabulary.</p>
              <Button onClick={() => refetch()}>Try again.</Button>
            </div>
          </CardContent>
        </Card>
      ) : vocabulary.rows.length === 0 ? (
        <CardContent className="text-center">
          <p>You don't have any vocabulary yet, create one.</p>
        </CardContent>
      ) : (
        <div className="grid gap-4 md:grid-cols-3">
          {vocabulary.rows.map((row) => (
            <VocabularyCard key={row.id} {...row} />
          ))}
          {Boolean(vocabulary?.hasMore) && (
            <Button
              onClick={() => setLimit((prev) => prev + 6)}
              className="col-span-full"
            >
              Load More
            </Button>
          )}
        </div>
      )}
    </Bounded>
  );
};

export default VocabLab;
