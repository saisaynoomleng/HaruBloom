import * as t from 'drizzle-orm/pg-core';
import { UserTable } from './users.schema';
import { chatLevel, chatMode, timestamps } from './schema-helper';

export const ChatTable = t.pgTable(
  'chats',
  {
    id: t.uuid('id').primaryKey().notNull().defaultRandom(),
    userId: t
      .uuid('user_id')
      .references(() => UserTable.id, { onDelete: 'cascade' })
      .notNull(),
    title: t.text('title').notNull(),
    mode: chatMode('mode').notNull().default('free_conversation'),
    level: chatLevel('level').notNull().default('a1'),
    ...timestamps,
  },
  (table) => [
    t.index('chat_userId_updatedAt_idx').on(table.userId, table.updatedAt),
  ],
);
