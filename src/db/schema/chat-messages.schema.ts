import * as t from 'drizzle-orm/pg-core';
import { ChatTable } from './chat.schema';
import { timestamps } from './schema-helper';
import type { UIMessage } from 'ai';

export const ChatMessageTable = t.pgTable(
  'chat_messages',
  {
    id: t.uuid('id').primaryKey().defaultRandom().notNull(),
    chatId: t
      .uuid('chat_id')
      .references(() => ChatTable.id, { onDelete: 'cascade' })
      .notNull(),
    content: t.jsonb('content').notNull().$type<UIMessage[]>,
    ...timestamps,
  },
  (table) => [t.index('chatMessage_chatId_idx').on(table.chatId)],
);
