'server-only';

import db from '..';

export type GetAllVocabularyQueryProps = {
  userId: string;
  limit: number;
  sortAlphabet?: 'asc' | 'desc';
  sortDate?: 'asc' | 'desc';
  isFeatured?: boolean;
  tag?: string;
};

export const getAllVocabularyQuery = async ({
  userId,
  limit,
  sortAlphabet = 'desc',
  sortDate = 'desc',
  isFeatured,
  tag: tagId,
}: GetAllVocabularyQueryProps) => {
  const rows = await db.query.VocabularyTable.findMany({
    columns: {
      id: true,
      tagId: true,
      name: true,
      phoneticInBurmese: true,
      phoneticInEnglish: true,
      contexts: true,
      partOfSpeech: true,
      isFeatured: true,
      difficulty: true,
      addedBy: true,
      createdAt: true,
    },
    where: {
      userId,
      ...(tagId ? { tagId } : undefined),
      ...(isFeatured !== undefined ? { isFeatured } : undefined),
    },
    orderBy: {
      ...(sortAlphabet === 'desc' ? { name: 'desc' } : { name: 'asc' }),
      ...(sortDate === 'desc' ? { createdAt: 'desc' } : { createdAt: 'asc' }),
    },
    limit: limit + 1,
  });

  const hasMore = rows.length > limit;

  return {
    hasMore,
    rows: rows.slice(0, limit),
  };
};
export type GetAllVocabularyResult = Awaited<
  ReturnType<typeof getAllVocabularyQuery>
>;

export const getVocabularyDetailQuery = async ({
  id,
  userId,
}: {
  id: string;
  userId: string;
}) => {
  const row = await db.query.VocabularyTable.findFirst({
    columns: {
      updatedAt: false,
    },
    where: { id, userId },
  });

  return row ?? null;
};
export type GetVocabularyDetailResult = Awaited<
  ReturnType<typeof getVocabularyDetailQuery>
>;
