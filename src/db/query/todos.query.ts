'use server';

import { and, asc, desc, eq } from 'drizzle-orm';
import db from '..';
import { TodoTable, type InferSelectTodoTable } from '../schema';

type Priority = InferSelectTodoTable['priority'];

type GetAllTodoQueryProps = {
  userId: string;
  bloomlistId: string;
  orderBy?: 'asc' | 'desc';
  filterByPriority?: Priority;
};

export const getAllTodoQuery = async ({
  userId,
  bloomlistId,
  orderBy = 'desc',
  filterByPriority,
}: GetAllTodoQueryProps) => {
  if (!userId) return [];

  const todos = await db
    .select({
      id: TodoTable.id,
      name: TodoTable.name,
      createdAt: TodoTable.createdAt,
      priority: TodoTable.priority,
      note: TodoTable.body,
      status: TodoTable.status,
      dueAt: TodoTable.dueAt,
    })
    .from(TodoTable)
    .where(
      and(
        eq(TodoTable.listId, bloomlistId),
        ...(filterByPriority ? [eq(TodoTable.priority, filterByPriority)] : []),
      ),
    )
    .orderBy(
      orderBy === 'asc' ? asc(TodoTable.createdAt) : desc(TodoTable.createdAt),
    );

  return todos;
};
