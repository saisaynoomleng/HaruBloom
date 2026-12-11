'server-only';

import { asc, eq } from 'drizzle-orm';
import db from '..';
import { TagTable } from '../schema';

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
