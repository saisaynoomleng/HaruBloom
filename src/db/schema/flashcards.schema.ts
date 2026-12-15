import { type InferInsertModel, type InferSelectModel, sql } from 'drizzle-orm';
import * as t from 'drizzle-orm/pg-core';
import { ChatTable } from './chats.schema';
import {
  chatMode,
  chatStyle,
  flashcardDifficulty,
  timestamps,
} from './schema-helper';
import { TagTable } from './tags.schema';
import { UserTable } from './users.schema';

export const FlashcardTable = t.pgTable(
  'flashcards',
  {
    id: t.uuid('id').primaryKey().defaultRandom(),
    userId: t
      .uuid('user_id')
      .references(() => UserTable.id, { onDelete: 'cascade' })
      .notNull(),
    tagId: t
      .uuid('tag_id')
      .references(() => TagTable.id, { onDelete: 'set null' }),
    question: t.text('question').notNull(),
    answer: t.text('answer').notNull(),
    isFeatured: t.boolean('is_featured').notNull().default(false),
    isArchived: t.boolean('is_archived').notNull().default(false),
    mode: chatMode('mode').notNull().default('free_conversation'),
    style: chatStyle('style').notNull().default('gentle'),
    difficulty: flashcardDifficulty('difficulty').notNull().default('beginner'),
    examples: t.jsonb('examples').notNull().$type<string[]>(),
    explanation: t.text('explanation'),
    sourceChatId: t
      .uuid('source_chat_id')
      .references(() => ChatTable.id, { onDelete: 'set null' }),
    sourceUserMessageId: t.text('source_user_message_id'),
    sourceAssistantMessageId: t.text('source_assistant_message_id'),
    nextReviewAt: t.timestamp('next_review_at', { withTimezone: true }),
    lastReviewAt: t.timestamp('last_review_at', { withTimezone: true }),
    ...timestamps,
  },
  (table) => [
    t.index('flashcard_userId_featured_idx').on(table.userId, table.isFeatured),
    t
      .index('flashcard_user_featured_idx')
      .on(table.userId, table.updatedAt)
      .where(sql`${table.isFeatured} IS TRUE`),
    t.index('flashcard_chatId_idx').on(table.sourceChatId),
    t.index('flashcard_tagId_idx').on(table.tagId),
  ],
);

export type InferSelectFlashcardTable = InferSelectModel<typeof FlashcardTable>;
export type InferInsertFlashcardTable = InferInsertModel<typeof FlashcardTable>;
