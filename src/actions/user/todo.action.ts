'use server';

import db from '@/db';
import { TodoListTable } from '@/db/schema';
import { auth } from '@/lib/auth';
import type { ActionResponse } from '@/lib/types';
import { TodoListFormSchema, type TodoListFormInput } from '@/lib/zod-schema';
import { headers } from 'next/headers';

export const createTodo = async (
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
