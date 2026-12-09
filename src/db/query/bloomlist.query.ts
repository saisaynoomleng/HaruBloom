'use server';

import { count, eq, desc, sql, asc, and } from 'drizzle-orm';
import db from '..';
import { BloomlistTable, TodoTable } from '../schema';

type GetBloomlistQueryProps = {
  userId: string;
  orderBy?: 'asc' | 'desc';
};

type DeleteBloomlistQueryProps = {
  userId: string;
  id: string;
};

type EditBloomlistQueryProps = DeleteBloomlistQueryProps & { name: string };

export const getAllBloomlistQuery = async ({
  userId,
  orderBy = 'desc',
}: GetBloomlistQueryProps) => {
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

export const deleteBloomlistQuery = async ({
  userId,
  id,
}: DeleteBloomlistQueryProps) => {
  const [deleted] = await db
    .delete(BloomlistTable)
    .where(and(eq(BloomlistTable.userId, userId), eq(BloomlistTable.id, id)))
    .returning({ id: BloomlistTable.id });

  return deleted ?? null;
};

export const editBloomlistQuery = async ({
  userId,
  id,
  name,
}: EditBloomlistQueryProps) => {
  const [list] = await db
    .update(BloomlistTable)
    .set({ name, updatedAt: new Date() })
    .where(and(eq(BloomlistTable.userId, userId), eq(BloomlistTable.id, id)))
    .returning({ id: BloomlistTable.id });

  return list ?? null;
};

export const getBloomlistTitleQuery = async (id: string, userId: string) => {
  const rows = await db.query.BloomlistTable.findFirst({
    columns: {
      name: true,
    },
    where: { id, userId },
  });

  return rows?.name ?? null;
};
