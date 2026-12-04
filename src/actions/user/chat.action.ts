'use server';

import db from '@/db';
import { getUserAuth } from '../auth.action';
import { ChatTable } from '@/db/schema';

export const getAllChats = async () => {
  try {
    const authData = await getUserAuth();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized',
      };
    }

    const { user } = authData;

    const chats = await db.query.ChatTable.findMany({
      columns: {
        id: true,
        title: true,
      },
      with: {
        messages: {
          columns: {
            id: true,
          },
        },
      },
      where: { userId: user.id },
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
    };
  }
};
