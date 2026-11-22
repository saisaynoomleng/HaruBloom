'use server';

import db from '@/db';
import { TodoListTable } from '@/db/schema';
import { auth } from '@/lib/auth';
import type { ActionResponse } from '@/lib/types';
import {
  DeleteTodoListFormSchema,
  EditTodoListFormSchema,
  TodoListFormSchema,
  type DeleteTodoListFormInput,
  type EditTodoListFormInput,
  type TodoListFormInput,
} from '@/lib/zod-schema';
import { and, eq } from 'drizzle-orm';
import { headers } from 'next/headers';

export const createTodoList = async (
  data: TodoListFormInput,
): Promise<ActionResponse<TodoListFormInput>> => {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return {
        success: false,
        errorMessage: 'Unauthorized',
      };
    }

    const { user } = session;

    const result = TodoListFormSchema.safeParse(data);

    if (!result.success) {
      const error = result.error.issues[0];

      return {
        success: false,
        errorMessage: 'Something went wrong',
        ...(error.path && {
          field: error.path.join('.') as keyof TodoListFormInput,
        }),
      };
    }

    const [list] = await db
      .insert(TodoListTable)
      .values({
        userId: user.id,
        name: result.data.name,
      })
      .returning({
        id: TodoListTable.id,
        name: TodoListTable.name,
      });

    return {
      success: true,
      message: `${list.name} created successfully!`,
    };
  } catch (error) {
    console.error('createTodo error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later!',
    };
  }
};

export const getAllTodoList = async () => {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return {
        success: false,
        errorMessage: 'Unauthorized',
      };
    }

    const { user } = session;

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
      where: { userId: user.id },
    });

    return {
      success: true,
      message: 'All todo list successfully fetch',
      data: todos,
    };
  } catch (error) {
    console.error('userGetAllTodo error', error);

    return {
      success: false,
      errorMessage: error instanceof Error ? error.message : 'Unknown Error',
    };
  }
};
export type getAllTodoList = Awaited<ReturnType<typeof getAllTodoList>>;

export const editTodoList = async (
  data: EditTodoListFormInput,
): Promise<ActionResponse<EditTodoListFormInput>> => {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return {
        success: false,
        errorMessage: 'Unauthorized',
      };
    }

    const { user } = session;

    const result = EditTodoListFormSchema.safeParse(data);

    if (!result.success) {
      const error = result.error.issues[0];

      return {
        success: false,
        errorMessage: error.message,
        ...(error.path && {
          field: error.path.join('.') as keyof EditTodoListFormInput,
        }),
      };
    }

    const { id, name } = result.data;

    const [todoList] = await db
      .update(TodoListTable)
      .set({
        name,
        updatedAt: new Date(),
      })
      .where(and(eq(TodoListTable.id, id), eq(TodoListTable.userId, user.id)))
      .returning();

    if (!todoList) {
      return {
        success: false,
        errorMessage: 'List not found.',
      };
    }

    return {
      success: true,
      message: 'List edited successfully!',
    };
  } catch (error) {
    console.error('editTodoList action error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};

export const deleteTodoList = async (
  data: DeleteTodoListFormInput,
): Promise<ActionResponse<DeleteTodoListFormInput>> => {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return {
        success: false,
        errorMessage: 'Unauthorized',
      };
    }

    const { user } = session;

    const result = DeleteTodoListFormSchema.safeParse(data);

    if (!result.success) {
      return {
        success: false,
        errorMessage: 'Invalid todo list',
      };
    }

    const { name, id } = result.data;

    const [deletedTodoList] = await db
      .delete(TodoListTable)
      .where(and(eq(TodoListTable.id, id), eq(TodoListTable.userId, user.id)))
      .returning({
        name: TodoListTable.name,
      });

    if (!deletedTodoList) {
      return {
        success: false,
        errorMessage: 'Todo list not found',
      };
    }

    return {
      success: true,
      message: `${name} has been deleted successfully!`,
    };
  } catch (error) {
    console.error('deleteTodoList action error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong!',
    };
  }
};
