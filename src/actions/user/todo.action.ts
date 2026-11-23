'use server';

import {
  CreateTodoFormSchema,
  type CreateTodoFormInput,
} from '@/lib/zod-schema';
import { getUserAuth } from '../auth.action';
import db from '@/db';
import type { ActionResponse, ActionResponseWithData } from '@/lib/types';
import { TodoTable } from '@/db/schema';

export const getAllTodo = async (listId: string) => {
  try {
    const authData = await getUserAuth();

    if (!authData?.user) {
      return [];
    }

    const lists = await db.query.TodoTable.findMany({
      columns: {
        id: true,
        name: true,
        listId: true,
        status: true,
        dueAt: true,
        priority: true,
        body: true,
      },
      where: { listId },
    });

    return lists;
  } catch (error) {
    console.error('getAllTodo action error', error);

    return [];
  }
};
