'server-only';

import { and, asc, desc, eq } from 'drizzle-orm';
import db from '..';
import { SummaryTable } from '../schema';

export type GetAllSummariesQueryProps = {
  userId: string;
  isFeatured?: boolean;
  sortByDate?: 'asc' | 'desc';
  limit?: number;
};

export const getAllSummariesQuery = async ({
  userId,
  isFeatured,
  sortByDate = 'desc',
  limit = 10,
}: GetAllSummariesQueryProps) => {
  const where = and(
    eq(SummaryTable.userId, userId),
    isFeatured !== undefined
      ? eq(SummaryTable.isFeatured, isFeatured)
      : undefined,
  );

  const rows = await db
    .select({
      id: SummaryTable.id,
      tagId: SummaryTable.tagId,
      title: SummaryTable.title,
      overview: SummaryTable.overview,
      isFeatured: SummaryTable.isFeatured,
      createdAt: SummaryTable.createdAt,
    })
    .from(SummaryTable)
    .where(where)
    .orderBy(
      sortByDate === 'asc'
        ? asc(SummaryTable.createdAt)
        : desc(SummaryTable.createdAt),
    )
    .limit(limit + 1);

  const hasMore = rows.length > limit;

  return {
    rows: rows.slice(0, limit),
    hasMore,
  };
};
