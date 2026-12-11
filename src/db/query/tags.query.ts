'server-only';

import { and, asc, desc, eq } from 'drizzle-orm';
import db from '..';
import { TagTable } from '../schema';

type GetAllTagsQueryProps = {
  userId: string;
  orderBy?: 'desc' | 'asc';
  sortBy?: 'asc' | 'desc';
  limit: number;
};

export const getUserTagsQuery = async (userId: string) => {
  const rows = await db
    .select({
      name: TagTable.name,
      id: TagTable.id,
      colorCode: TagTable.colorCode,
    })
    .from(TagTable)
    .where(eq(TagTable.userId, userId))
    .orderBy(asc(TagTable.name));

  return rows;
};

export const getAllTagsQuery = async ({
  userId,
  orderBy = 'desc',
  sortBy = 'asc',
  limit = 12,
}: GetAllTagsQueryProps) => {
  const rows = await db
    .select({
      id: TagTable.id,
      name: TagTable.name,
      colorCode: TagTable.colorCode,
      createdAt: TagTable.createdAt,
    })
    .from(TagTable)
    .where(eq(TagTable.userId, userId))
    .orderBy(
      sortBy === 'asc' ? asc(TagTable.name) : desc(TagTable.name),
      orderBy === 'asc' ? asc(TagTable.createdAt) : desc(TagTable.createdAt),
    )
    .limit(limit + 1);

  const hasMore = rows.length > limit;

  return {
    rows: rows.slice(0, limit),
    hasMore,
  };
};
