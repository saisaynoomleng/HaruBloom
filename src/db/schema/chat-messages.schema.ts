import type { UIMessage } from 'ai';
import type { InferInsertModel, InferSelectModel } from 'drizzle-orm';
import * as t from 'drizzle-orm/pg-core';
import { ChatTable } from './chats.schema';
import { timestamps } from './schema-helper';
import * as z from 'zod';

export const ChatMessageRoleValues = ['system', 'user', 'assistant'] as const;
export const ChatMessageStatusValues = ['completed', 'streaming'] as const;

export const ChatMessageRoleSchema = z.enum(ChatMessageRoleValues);

export const ChatMessageStatus = z.enum(ChatMessageStatusValues);

export const chatMessageRole = t.pgEnum(
  'chat_message_role',
  ChatMessageRoleValues,
);
export const chatMessageStatus = t.pgEnum(
  'chat_message_status',
  ChatMessageStatusValues,
);

export const ChatMessageTable = t.pgTable(
  'chat_messages',
  {
    id: t.text('id').notNull(),
    chatId: t
      .uuid('chat_id')
      .references(() => ChatTable.id, { onDelete: 'cascade' })
      .notNull(),
    seq: t
      .bigint('seq', { mode: 'number' })
      .notNull()
      .generatedAlwaysAsIdentity(),
    role: chatMessageRole('role').notNull(),
    parts: t.json('parts').notNull().$type<UIMessage['parts']>(),
    metadata: t.json('metadata').$type<UIMessage['metadata']>(),
    status: chatMessageStatus('status').notNull().default('completed'),
    ...timestamps,
  },
  (table) => [
    t.index('chatMessage_chatId_seq_idx').on(table.chatId, table.seq),
    t.primaryKey({ columns: [table.chatId, table.id] }),
  ],
);

export type InferSelectChatMessageTable = InferSelectModel<
  typeof ChatMessageTable
>;
export type InferInsertChatMessageTable = InferInsertModel<
  typeof ChatMessageTable
>;
export type ChatMessageRole = z.infer<typeof ChatMessageRoleSchema>;
export type ChatMessageStatus = z.infer<typeof ChatMessageStatus>;
