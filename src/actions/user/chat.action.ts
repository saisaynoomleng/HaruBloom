'use server';

import db from '@/db';
import { getUserAuth } from '../auth.action';
import { ChatTable } from '@/db/schema';
import type { GetAllDataResult } from '@/lib/types';

type ChatListItem = {
  id: string;
  title: string;
  updatedAt: string | Date;
  isPinned: boolean;
};

export const getAllChats = async (): Promise<
  GetAllDataResult<ChatListItem[]>
> => {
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

    const chats = await db.query.ChatTable.findMany({
      columns: {
        id: true,
        title: true,
        updatedAt: true,
        isPinned: true,
      },
      where: { userId: user.id },
      orderBy: { updatedAt: 'desc' },
      limit: 100,
    });

    if (!chats) {
      return {
        success: false,
        errorMessage: 'Unable to get the chats',
        data: [],
      };
    }

    return {
      success: true,
      data: chats,
    };
  } catch (error) {
    console.log('getAllChats error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
      data: [],
    };
  }
};
