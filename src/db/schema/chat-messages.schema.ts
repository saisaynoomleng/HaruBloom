import type { UIMessage } from 'ai';
import type { InferInsertModel, InferSelectModel } from 'drizzle-orm';
import * as t from 'drizzle-orm/pg-core';
import { ChatTable } from './chats.schema';
import {
  chatMessageRole,
  chatMessageStatus,
  timestamps,
} from './schema-helper';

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
