'server-only';

import { and, asc, desc, eq } from 'drizzle-orm';
import db from '..';
import {
  FlashcardExampleTable,
  FlashcardTable,
  type InferSelectFlashcardTable,
} from '../schema';

export type GetAllFlashcardQueryProps = {
  userId: string;
  orderBy?: 'asc' | 'desc';
  tag?: string;
  limit?: number;
  difficulty?: InferSelectFlashcardTable['difficulty'];
  isFeatured?: boolean;
};

export const getAllFlashcardsQuery = async ({
  userId,
  orderBy,
  tag,
  limit = 12,
  difficulty,
  isFeatured,
}: GetAllFlashcardQueryProps) => {
  const where = and(
    eq(FlashcardTable.userId, userId),
    tag ? eq(FlashcardTable.tagId, tag) : undefined,
    difficulty ? eq(FlashcardTable.difficulty, difficulty) : undefined,
    isFeatured !== undefined
      ? eq(FlashcardTable.isFeatured, isFeatured)
      : undefined,
  );

  const rows = await db
    .select({
      id: FlashcardTable.id,
      question: FlashcardTable.question,
      answer: FlashcardTable.answer,
      isFeatured: FlashcardTable.isFeatured,
      difficulty: FlashcardTable.difficulty,
      createdAt: FlashcardTable.createdAt,
      tagId: FlashcardTable.tagId,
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

export const getFlashcardDetailQuery = async ({
  flashcardId,
  userId,
}: {
  flashcardId: string;
  userId: string;
}) => {
  const row = await db.query.FlashcardTable.findFirst({
    columns: {
      id: true,
      tagId: true,
      question: true,
      answer: true,
      isFeatured: true,
      difficulty: true,
      createdAt: true,
      type: true,
      explanation: true,
    },
    with: {
      examples: {
        columns: {
          id: true,
          text: true,
        },
      },
    },
    where: { id: flashcardId, userId },
  });

  return row ?? null;
};
export type FlashcardDetailResult = Awaited<
  ReturnType<typeof getFlashcardDetailQuery>
>;
