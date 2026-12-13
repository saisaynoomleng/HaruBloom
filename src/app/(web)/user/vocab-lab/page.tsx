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
  const [limit, setLimit] = useState<number>(20);

  const sortAlphabet = searchParams.get('sortAlphabet') as 'desc' | 'asc';
  const sortDate = searchParams.get('sortDate') as 'asc' | 'desc';
  const isFeatured = parseBoolean(searchParams.get('isFeatured'));
  const tagId = searchParams.get('tagId') ?? '';

  useEffect(() => {
    setLimit(20);
  }, [sortDate, isFeatured, tagId, sortAlphabet]);

  return (
    <Bounded as={'main'} size="md" isCentered spacing="sm">
      <UserDashboardHero
        title="vocab lab"
        eyebrow="Every new word is a new possibility."
        body1="Vocab Labs is your personal vocabulary collection, where you can keep track of new words and expressions you discover while learning with Harubloom. Save vocabulary from your conversations with your AI tutor or add words manually whenever you come across something worth remembering."
        body2={` Revisit saved words, explore their meanings, and build your vocabulary one word at a time. Keep everything you've learned in one place and turn new discoveries into words you confidently use.`}
      />

      <div className="flex flex-wrap items-center justify-between">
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
            name="Sort By Letters"
            orderList={SORT_LIST}
            orderBy="sortAlphabet"
          />
        </div>
      </div>
    </Bounded>
  );
};

export default VocabLab;
