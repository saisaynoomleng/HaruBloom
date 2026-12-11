'server-only';

import { and, asc, desc, eq } from 'drizzle-orm';
import db from '..';
import { FlashcardTable, type InferSelectFlashcardTable } from '../schema';

export type GetAllFlashcardQueryProps = {
  userId: string;
  orderBy?: 'asc' | 'desc';
  tag?: string;
  limit?: number;
  difficulty?: InferSelectFlashcardTable['difficulty'];
};

export const getAllFlashcardsQuery = async ({
  userId,
  orderBy,
  tag,
  limit = 12,
  difficulty,
}: GetAllFlashcardQueryProps) => {
  const where = and(
    eq(FlashcardTable.userId, userId),
    tag ? eq(FlashcardTable.tagId, tag) : undefined,
    difficulty ? eq(FlashcardTable.difficulty, difficulty) : undefined,
  );

  const rows = await db
    .select({
      id: FlashcardTable.id,
      question: FlashcardTable.question,
      answer: FlashcardTable.answer,
      isFeatured: FlashcardTable.isFeatured,
      difficulty: FlashcardTable.difficulty,
      createdAt: FlashcardTable.createdAt,
    })
    .from(FlashcardTable)
    .where(where)
    .orderBy(
      orderBy === 'asc'
        ? asc(FlashcardTable.createdAt)
        : desc(FlashcardTable.createdAt),
    )
    .limit(limit + 1);

  const hasMoreRow = rows.length > limit;

  return {
    rows: rows.slice(0, limit),
    hasMoreRow,
  };
};
