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

export const getSummaryDetailQuery = async ({
  userId,
  summaryId,
}: {
  userId: string;
  summaryId: string;
}) => {
  const row = await db.query.SummaryTable.findFirst({
    columns: {
      tagId: true,
      title: true,
      overview: true,
      importantPoints: true,
      furtherReadings: true,
      learningTips: true,
      mistakes: true,
      isFeatured: true,
      isArchived: true,
      nextReviewAt: true,
      lastReviewAt: true,
      createdAt: true,
    },
    with: {
      vocabulary: {
        columns: {
          id: true,
          name: true,
          phoneticInBurmese: true,
          phoneticInEnglish: true,
          definitionInBurmese: true,
          definitionInEnglish: true,
          examples: true,
        },
      },
    },
    where: { userId, id: summaryId },
  });

  return row ?? null;
};
export type getSummaryDetailQueryResult = Awaited<
  ReturnType<typeof getSummaryDetailQuery>
>;
