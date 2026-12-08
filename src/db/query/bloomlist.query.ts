'use server';

import { count, eq, desc, sql, asc } from 'drizzle-orm';
import db from '..';
import { BloomlistTable, TodoTable } from '../schema';

type BloomlistQueryProps = {
  userId: string;
  orderBy?: 'asc' | 'desc';
};

export const getAllBloomlistQuery = async ({
  userId,
  orderBy = 'desc',
}: BloomlistQueryProps) => {
  const rows = await db
    .select({
      id: BloomlistTable.id,
      name: BloomlistTable.name,
      createdAt: BloomlistTable.createdAt,
      totalTodos: count(TodoTable.id),
    })
    .from(BloomlistTable)
    .leftJoin(TodoTable, eq(BloomlistTable.id, TodoTable.listId))
    .where(eq(BloomlistTable.userId, userId))
    .groupBy(BloomlistTable.id, BloomlistTable.name, BloomlistTable.createdAt)
    .orderBy(
      orderBy === 'asc'
        ? asc(BloomlistTable.createdAt)
        : desc(BloomlistTable.createdAt),
    );

  return rows;
};

export type getAllBloomlistQueryResult = Awaited<
  ReturnType<typeof getAllBloomlistQuery>
>;
