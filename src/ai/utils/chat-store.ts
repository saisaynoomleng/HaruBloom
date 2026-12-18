'server-only';

import { TypeValidationError, type UIMessage, validateUIMessages } from 'ai';
import { and, eq, gt, sql } from 'drizzle-orm';
import db from '@/db';
import {
  ChatMessageTable,
  ChatTable,
  type InferInsertChatTable,
} from '@/db/schema';
import type { ChatUIMessage } from '../types';

type EnsureChatForUserProps = {
  chatId: string;
  userId: string;
  mode?: InferInsertChatTable['mode'];
  level?: InferInsertChatTable['level'];
  style?: InferInsertChatTable['style'];
};

export const ensureChatForUser = async ({
  chatId,
  userId,
  mode,
  level,
  style,
}: EnsureChatForUserProps) => {
  await db
    .insert(ChatTable)
    .values({
      id: chatId,
      userId,
      title: '',
      mode: mode ?? 'free_conversation',
      level: level ?? 'a1',
      style: style ?? 'gentle',
    })
    .onConflictDoNothing({ target: ChatTable.id });

  const [chat] = await db
    .select({ id: ChatTable.id, title: ChatTable.title })
    .from(ChatTable)
    .where(and(eq(ChatTable.id, chatId), eq(ChatTable.userId, userId)))
    .limit(1);

  return chat ?? null;
};

export const beginInTurn = async ({
  chatId,
  userMessage,
  assistantMessageId,
}: {
  chatId: string;
  userMessage: UIMessage;
  assistantMessageId: string;
}) => {
  const userMessageSeq = db
    .select({ seq: ChatMessageTable.seq })
    .from(ChatMessageTable)
    .where(
      and(
        eq(ChatMessageTable.chatId, chatId),
        eq(ChatMessageTable.id, userMessage.id),
      ),
    );

  await db.batch([
    db
      .insert(ChatMessageTable)
      .values({
        id: userMessage.id,
        chatId,
        role: 'user',
        parts: userMessage.parts,
        metadata: userMessage?.metadata ?? null,
        status: 'completed',
      })
      .onConflictDoUpdate({
        target: [ChatMessageTable.id, ChatMessageTable.chatId],
        set: {
          role: 'user',
          parts: userMessage.parts,
          metadata: userMessage?.metadata ?? null,
          status: 'completed',
        },
      }),

    db
      .delete(ChatMessageTable)
      .where(
        and(
          eq(ChatMessageTable.id, userMessage.id),
          gt(ChatMessageTable.seq, sql`${userMessageSeq}`),
        ),
      ),

    db.insert(ChatMessageTable).values({
      chatId,
      id: assistantMessageId,
      role: 'assistant',
      parts: [],
      status: 'streaming',
    }),

    db
      .update(ChatTable)
      .set({ updatedAt: new Date() })
      .where(eq(ChatTable.id, chatId)),
  ]);
};

export const completeAssistantMessage = async ({
  chatId,
  message,
}: {
  chatId: string;
  message: UIMessage;
}) => {
  if (message.parts.length === 0) {
    return await db
      .delete(ChatMessageTable)
      .where(
        and(
          eq(ChatMessageTable.chatId, chatId),
          eq(ChatMessageTable.id, message.id),
        ),
      );
  }

  await db
    .update(ChatMessageTable)
    .set({
      parts: message.parts,
      metadata: message.metadata ?? null,
      status: 'completed',
    })
    .where(
      and(
        eq(ChatMessageTable.chatId, chatId),
        eq(ChatMessageTable.id, message.id),
      ),
    );
};

export const setChatTitleIfEmpty = async ({
  chatId,
  title,
}: {
  chatId: string;
  title: string;
}) => {
  await db
    .update(ChatTable)
    .set({
      title,
    })
    .where(and(eq(ChatTable.id, chatId), eq(ChatTable.title, '')));
};

export const loadChatMessages = async ({
  chatId,
}: {
  chatId: string;
}): Promise<UIMessage[]> => {
  const rows = await db
    .select({
      id: ChatMessageTable.id,
      role: ChatMessageTable.role,
      parts: ChatMessageTable.parts,
      metadata: ChatMessageTable.metadata,
    })
    .from(ChatMessageTable)
    .where(
      and(
        eq(ChatMessageTable.chatId, chatId),
        eq(ChatMessageTable.status, 'completed'),
      ),
    )
    .orderBy(ChatMessageTable.seq);

  return rows.map(({ metadata, ...message }) =>
    metadata === null ? message : { ...message, metadata },
  );
};

export const loadValidatedChatMessages = async ({
  chatId,
}: {
  chatId: string;
}): Promise<UIMessage[] | ChatUIMessage[]> => {
  const messages = await loadChatMessages({ chatId });

  if (messages.length === 0) return [];

  try {
    return await validateUIMessages({ messages });
  } catch (error) {
    if (TypeValidationError.isInstance(error)) {
      console.error('Stored chat messsages failed validation', error);

      return [];
    }

    throw error;
  }
};

export const getChatMessagesForUser = async ({
  chatId,
  userId,
}: {
  chatId: string;
  userId: string;
}): Promise<UIMessage[] | null> => {
  const [chat] = await db
    .select({ userId: ChatTable.userId })
    .from(ChatTable)
    .where(eq(ChatTable.id, chatId));

  if (!chat) return [];

  if (chat.userId !== userId) return null;

  return loadValidatedChatMessages({ chatId });
};
