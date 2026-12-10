'server-only';

import { desc, eq } from 'drizzle-orm';
import db from '..';
import { ChatTable } from '../schema/chat.schema';

export const getAllChatsQuery = async ({ userId }: { userId: string }) => {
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
