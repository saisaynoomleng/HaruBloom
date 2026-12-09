'use server';

import type { InferSelectTodoTable } from '@/db/schema';
import {
  TodoListsSchema,
  type TodoListsSchemaOutput,
} from '@/lib/data-access-schema';
import type { ActionResponseWithData } from '@/lib/types';
import { getUserAuth } from '../auth.action';
import { getAllTodoQuery } from '@/db/query/todolist.query';

type GetTodosProps = {
  bloomlistId: string;
  orderBy?: 'asc' | 'desc';
  filterByPriority?: InferSelectTodoTable['priority'];
};

export const getTodos = async ({
  bloomlistId,
  orderBy = 'desc',
  filterByPriority,
}: GetTodosProps): Promise<ActionResponseWithData<TodoListsSchemaOutput>> => {
  try {
    const authData = await getUserAuth();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized',
        data: [],
      };
    }

    const { user } = authData;

    const result = await getAllTodoQuery({
      userId: user.id,
      bloomlistId,
      orderBy,
      filterByPriority,
    });

    const validatedResult = TodoListsSchema.parse(result);

    return {
      success: true,
      message: '',
      data: validatedResult,
    };
  } catch (error) {
    console.error(`getTodos error`, error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
      data: [],
    };
  }
};
