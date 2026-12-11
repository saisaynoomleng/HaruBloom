'use server';

import { TodoTable, type InferSelectTodoTable } from '@/db/schema';
import {
  TodoListsSchema,
  type TodoListsSchemaResult,
} from '@/lib/data-access-schema';
import type { ActionResponse, ActionResponseWithData } from '@/lib/types';
import { getUserAuthQuery } from '../auth.action';
import { getAllTodoQuery } from '@/db/query/todos.query';
import {
  CreateTodoFormSchema,
  EditTodoFormSchema,
  type CreateTodoFormInput,
  type CreateTodoFormOutput,
  type EditTodoFormInput,
  type EditTodoFormOutput,
} from '@/lib/zod-schema';
import db from '@/db';
import { and, eq } from 'drizzle-orm';

type GetTodosProps = {
  bloomlistId: string;
  orderBy?: 'asc' | 'desc';
  filterByPriority?: InferSelectTodoTable['priority'];
};

export const getTodos = async ({
  bloomlistId,
  orderBy = 'desc',
  filterByPriority,
}: GetTodosProps): Promise<ActionResponseWithData<TodoListsSchemaResult>> => {
  try {
    const authData = await getUserAuthQuery();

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

export const createTodo = async (
  data: CreateTodoFormInput,
): Promise<ActionResponse> => {
  try {
    const authData = await getUserAuthQuery();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'unauthorized',
      };
    }

    const result = CreateTodoFormSchema.safeParse(data);

    if (!result.success) {
      const error = result.error.issues[0];

      return {
        success: false,
        errorMessage: error.message,
      };
    }

    const { listId, name, priority, body, dueAt, status } = result.data;

    const [createdTodo] = await db
      .insert(TodoTable)
      .values({
        listId,
        name,
        priority,
        body,
        dueAt,
        status,
      })
      .returning({ id: TodoTable.id });

    if (!createdTodo) {
      return {
        success: false,
        errorMessage: 'Cannot create todo right now, try again later.',
      };
    }

    return {
      success: true,
      message: 'Todo created successfully',
    };
  } catch (error) {
    console.error(`createTodo error`, error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};

export const deleteTodo = async (id: string): Promise<ActionResponse> => {
  try {
    const authData = await getUserAuthQuery();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'unauthorized',
      };
    }

    const [deleteTodo] = await db
      .delete(TodoTable)
      .where(eq(TodoTable.id, id))
      .returning({ id: TodoTable.id });

    if (!deleteTodo) {
      return {
        success: false,
        errorMessage: 'Cannot delete todo right now, try again.',
      };
    }

    return {
      success: true,
      message: 'Todo deleted successfully!',
    };
  } catch (error) {
    console.error(`deleteTodo error`, error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};

export const markCompleteTodo = async (id: string): Promise<ActionResponse> => {
  try {
    const authData = await getUserAuthQuery();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'unauthorized',
      };
    }

    const [completed] = await db
      .update(TodoTable)
      .set({ status: 'complete', updatedAt: new Date() })
      .where(eq(TodoTable.id, id))
      .returning({ id: TodoTable.id });

    if (!completed) {
      return {
        success: false,
        errorMessage: 'Cannot update/edit todo right now, try again.',
      };
    }

    return {
      success: true,
      message: 'Congratulation! Keep up the great work.',
    };
  } catch (error) {
    console.error(`markCompletedTodo error`, error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};

export const markUncompleteTodo = async (
  id: string,
): Promise<ActionResponse> => {
  try {
    const authData = await getUserAuthQuery();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'unauthorized',
      };
    }

    const [uncompleted] = await db
      .update(TodoTable)
      .set({ status: 'new', updatedAt: new Date() })
      .where(eq(TodoTable.id, id))
      .returning({ id: TodoTable.id });

    if (!uncompleted) {
      return {
        success: false,
        errorMessage: 'Cannot update/edit todo right now, try again.',
      };
    }

    return {
      success: true,
      message: 'Todo marked uncompleted!',
    };
  } catch (error) {
    console.error(`markUncompletedTodo error`, error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};

export const editTodo = async (
  data: EditTodoFormInput,
): Promise<ActionResponse> => {
  try {
    const authData = await getUserAuthQuery();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'unauthorized',
      };
    }

    const result = EditTodoFormSchema.safeParse(data);

    if (!result.success) {
      const error = result.error.issues[0];

      return {
        success: false,
        errorMessage: error.message,
      };
    }

    const { listId, id, name, priority, body, dueAt, status } = result.data;

    const [editTodo] = await db
      .update(TodoTable)
      .set({
        name,
        priority,
        body,
        dueAt,
        status,
        updatedAt: new Date(),
      })
      .where(and(eq(TodoTable.listId, listId), eq(TodoTable.id, id)))
      .returning({ id: TodoTable.id });

    if (!editTodo) {
      return {
        success: false,
        errorMessage: 'Cannot create todo right now, try again later.',
      };
    }

    return {
      success: true,
      message: `${name} edited successfully`,
    };
  } catch (error) {
    console.error(`editTodo error`, error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};
