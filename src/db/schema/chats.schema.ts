import * as t from 'drizzle-orm/pg-core';
import { UserTable } from './users.schema';
import { chatLevel, chatMode, chatStyle, timestamps } from './schema-helper';
import type { InferInsertModel, InferSelectModel } from 'drizzle-orm';
import { TagTable } from './tags.schema';

export const ChatTable = t.pgTable(
  'chats',
  {
    id: t.uuid('id').primaryKey().notNull().defaultRandom(),
    userId: t
      .uuid('user_id')
      .references(() => UserTable.id, { onDelete: 'cascade' })
      .notNull(),
    tagId: t
      .uuid('tag_id')
      .references(() => TagTable.id, { onDelete: 'set null' }),
    title: t.text('title').notNull(),
    mode: chatMode('mode').notNull().default('free_conversation'),
    style: chatStyle('style').notNull().default('gentle'),
    level: chatLevel('level').notNull().default('a1'),
    isPinned: t.boolean('is_pinned').notNull().default(false),
    ...timestamps,
  },
  (table) => [
    t.index('chat_userId_updatedAt_idx').on(table.userId, table.updatedAt),
    t.index('chat_tagId_idx').on(table.tagId),
  ],
);

export type InferInsertChatTable = InferInsertModel<typeof ChatTable>;
export type InferSelectChatTable = InferSelectModel<typeof ChatTable>;
