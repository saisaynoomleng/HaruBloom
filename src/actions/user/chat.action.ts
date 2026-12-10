'use server';

import { ChatsSchema, type ChatsSchemaResult } from '@/lib/data-access-schema';
import type { ActionResponseWithData } from '@/lib/types';
import { getUserAuth } from '../auth.action';
import { getAllChatsQuery } from '@/db/query/chats.query';

export const getAllChats = async (): Promise<
  ActionResponseWithData<ChatsSchemaResult>
> => {
  try {
    const authData = await getUserAuth();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized!',
        data: [],
      };
    }

    const result = await getAllChatsQuery({ userId: authData.user.id });
    const validatedResult = ChatsSchema.parse(result);

    return {
      success: true,
      message: 'Chat data',
      data: validatedResult,
    };
  } catch (error) {
    console.error('getAllChats error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
      data: [],
    };
  }
};
