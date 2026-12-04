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
            content: true,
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

export const createChat = async (): Promise<string> => {
  try {
    const authData = await getUserAuth();

    if (!authData) {
      return '';
    }

    const { user } = authData;

    const [chat] = await db
      .insert(ChatTable)
      .values({
        userId: user.id,
        title: '', // ai generated title when user type
        mode: 'free_conversation', // will get from searchParams
        level: 'a1', // will get from User's level table
      })
      .onConflictDoUpdate({
        target: ChatTable.id,
        set: {
          title: '',
          mode: 'free_conversation',
          level: 'a1', // will get from User's level table
        },
      })
      .returning({ id: ChatTable.id });

    return chat.id;
  } catch (error) {
    console.error('createChat error', error);

    return '';
  }
};
