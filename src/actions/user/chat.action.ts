'use server';

import {
  ChatsSchema,
  ChatsSchemaForPage,
  type ChatsSchemaForPageResult,
  type ChatsSchemaResult,
} from '@/lib/data-access-schema';
import type { ActionResponse, ActionResponseWithData } from '@/lib/types';
import { getUserAuth } from '../auth.action';
import {
  getAllChatsQuery,
  getAllChatsQueryForUserPage,
} from '@/db/query/chats.query';
import db from '@/db';
import { ChatTable } from '@/db/schema';
import { and, eq } from 'drizzle-orm';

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

export const getAllChatsForPage = async ({
  filterBy,
  orderBy,
}: {
  filterBy: 'all' | 'pinned';
  orderBy: 'desc' | 'asc';
}): Promise<ActionResponseWithData<ChatsSchemaForPageResult>> => {
  try {
    const authData = await getUserAuth();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized!',
        data: [],
      };
    }

    const result = await getAllChatsQueryForUserPage({
      userId: authData.user.id,
      filterBy,
      orderBy,
    });
    const validatedResult = ChatsSchemaForPage.parse(result);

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

export const deleteChat = async (chatId: string): Promise<ActionResponse> => {
  try {
    const authData = await getUserAuth();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized',
      };
    }

    const { user } = authData;

    const [deleteChat] = await db
      .delete(ChatTable)
      .where(and(eq(ChatTable.userId, user.id), eq(ChatTable.id, chatId)))
      .returning({ id: ChatTable.id });

    if (!deleteChat) {
      return {
        success: false,
        errorMessage: 'Cannot delete the chat right now',
      };
    }

    return {
      success: true,
      message: 'Chat deleted',
    };
  } catch (error) {
    console.error('deleteChat error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later',
    };
  }
};

export const pinChat = async (chatId: string): Promise<ActionResponse> => {
  try {
    const authData = await getUserAuth();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized',
      };
    }

    const { user } = authData;

    const [pinned] = await db
      .update(ChatTable)
      .set({
        isPinned: true,
        updatedAt: new Date(),
      })
      .where(and(eq(ChatTable.userId, user.id), eq(ChatTable.id, chatId)))
      .returning({ id: ChatTable.id });

    if (!pinned) {
      return {
        success: false,
        errorMessage: 'Cannot pin the chat right now, try again',
      };
    }

    return {
      success: true,
      message: 'Chat is pinned successfully!',
    };
  } catch (error) {
    console.error('pinChat error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};

export const unPinChat = async (chatId: string): Promise<ActionResponse> => {
  try {
    const authData = await getUserAuth();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized',
      };
    }

    const { user } = authData;

    const [pinned] = await db
      .update(ChatTable)
      .set({
        isPinned: false,
        updatedAt: new Date(),
      })
      .where(and(eq(ChatTable.userId, user.id), eq(ChatTable.id, chatId)))
      .returning({ id: ChatTable.id });

    if (!pinned) {
      return {
        success: false,
        errorMessage: 'Cannot un-pin the chat right now, try again',
      };
    }

    return {
      success: true,
      message: 'Chat is pinned successfully!',
    };
  } catch (error) {
    console.error('unPinChat error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};
