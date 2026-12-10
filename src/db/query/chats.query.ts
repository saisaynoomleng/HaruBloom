'server-only';

import { and, asc, desc, eq } from 'drizzle-orm';
import db from '..';
import { ChatTable } from '../schema/chats.schema';

type GetAllChatsQueryProps = {
  userId: string;
  filterBy?: 'pinned' | 'all';
  orderBy?: 'asc' | 'desc';
};

export const getAllChatsQuery = async ({ userId }: GetAllChatsQueryProps) => {
  const rows = await db
    .select({
      title: ChatTable.title,
      id: ChatTable.id,
      updatedAt: ChatTable.updatedAt,
      isPinned: ChatTable.isPinned,
    })
    .from(ChatTable)
    .where(eq(ChatTable.userId, userId))
    .orderBy(desc(ChatTable.updatedAt))
    .limit(100);

  return rows;
};

export const getAllChatsQueryForUserPage = async ({
  userId,
  filterBy = 'all',
  orderBy = 'desc',
}: GetAllChatsQueryProps) => {
  const where =
    filterBy === 'pinned'
      ? and(eq(ChatTable.userId, userId), eq(ChatTable.isPinned, true))
      : eq(ChatTable.userId, userId);

  const rows = await db
    .select({
      title: ChatTable.title,
      id: ChatTable.id,
      updatedAt: ChatTable.updatedAt,
      createdAt: ChatTable.createdAt,
      isPinned: ChatTable.isPinned,
      mode: ChatTable.mode,
    })
    .from(ChatTable)
    .where(where)
    .orderBy(
      orderBy === 'asc' ? asc(ChatTable.createdAt) : desc(ChatTable.createdAt),
    )
    .limit(100);

  return rows;
};
