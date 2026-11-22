'use server';

import db from '@/db';

export const userGetAllTodo = async (userId: string) => {
  try {
    const todos = await db.query.TodoListTable.findMany({
      columns: {
        name: true,
        id: true,
      },
      with: {
        todos: {
          columns: {
            id: true,
            listId: true,
            name: true,
            body: true,
            priority: true,
            status: true,
            dueAt: true,
          },
        },
      },
      where: { userId },
    });

    return todos;
  } catch (error) {
    console.error('userGetAllTodo error', error);

    return [];
  }
};
export type UserGetAllTodo = Awaited<ReturnType<typeof userGetAllTodo>>;
