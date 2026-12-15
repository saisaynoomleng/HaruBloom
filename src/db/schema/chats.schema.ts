import { type InferInsertModel, type InferSelectModel, sql } from 'drizzle-orm';
import * as t from 'drizzle-orm/pg-core';
import { cefrLevel, chatMode, chatStyle, timestamps } from './schema-helper';
import { TagTable } from './tags.schema';
import { UserTable } from './users.schema';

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
    level: cefrLevel('level').notNull().default('a1'),
    isPinned: t.boolean('is_pinned').notNull().default(false),
    isFeatured: t.boolean('is_featured').notNull().default(false),
    ...timestamps,
  },
  (table) => [
    t.index('chat_userId_updatedAt_idx').on(table.userId, table.updatedAt),
    t.index('chat_tagId_idx').on(table.tagId),
    t
      .index('chat_userId_featured_idx')
      .on(table.userId)
      .where(sql`${table.isFeatured} IS TRUE`),
  ],
);

export type InferInsertChatTable = InferInsertModel<typeof ChatTable>;
export type InferSelectChatTable = InferSelectModel<typeof ChatTable>;
