'server-only';

import db from '@/db';
import { ChatMessageTable, ChatTable } from '@/db/schema';
import { TypeValidationError, validateUIMessages, type UIMessage } from 'ai';
import { and, asc, eq, gt, sql } from 'drizzle-orm';

export const ensureChatForUser = async ({
  chatId,
  userId,
}: {
  chatId: string;
  userId: string;
}) => {
  await db
    .insert(ChatTable)
    .values({
      id: chatId,
      userId,
      title: '',
    })
    .onConflictDoNothing({ target: ChatTable.id });

  const [chat] = await db
    .select({ id: ChatTable.id, title: ChatTable.title })
    .from(ChatTable)
    .where(and(eq(ChatTable.id, chatId), eq(ChatTable.userId, userId)))
    .limit(1);

  return chat ?? null;
};

export const loadPreviousMessages = async ({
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
    .orderBy(asc(ChatMessageTable.seq));

  return rows.map(({ metadata, ...message }) =>
    metadata == null ? message : { ...message, metadata },
  );
};

export const loadValidatedPreviousMessages = async ({
  chatId,
}: {
  chatId: string;
}): Promise<UIMessage[]> => {
  const messages = await loadPreviousMessages({ chatId });

  if (messages.length === 0) return [];

  try {
    return await validateUIMessages({ messages });
  } catch (error) {
    if (error instanceof TypeValidationError) {
      console.error(`Stored chat messages failed validation`, error);
      return [];
    }
    throw error;
  }
};

export const getChatMessagesForUser = async ({
  userId,
  chatId,
}: {
  userId: string;
  chatId: string;
}): Promise<UIMessage[] | null> => {
  const [chat] = await db
    .select({ userId: ChatTable.userId })
    .from(ChatTable)
    .where(eq(ChatTable.id, chatId));

  if (!chat) return [];
  if (chat.userId !== userId) return null;

  return loadValidatedPreviousMessages({ chatId });
};

export const beginInTurn = async ({
  userMessage,
  chatId,
  assistantMessageId,
}: {
  userMessage: UIMessage;
  chatId: string;
  assistantMessageId: string;
}) => {
  const userMessageSeq = await db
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
        chatId,
        id: userMessage.id,
        role: 'user',
        parts: userMessage.parts,
        metadata: userMessage.metadata ?? null,
      })
      .onConflictDoUpdate({
        target: [ChatMessageTable.chatId, ChatMessageTable.id],
        set: {
          role: 'user',
          parts: userMessage.parts,
          metadata: userMessage.metadata ?? null,
          status: 'completed',
        },
      }),

    db
      .delete(ChatMessageTable)
      .where(
        and(
          eq(ChatMessageTable.chatId, chatId),
          gt(ChatMessageTable.seq, sql`(${userMessageSeq})`),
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
