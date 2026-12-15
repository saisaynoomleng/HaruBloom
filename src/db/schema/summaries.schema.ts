import type { InferInsertModel, InferSelectModel } from 'drizzle-orm';
import * as t from 'drizzle-orm/pg-core';
import { ChatTable } from './chats.schema';
import { timestamps } from './schema-helper';
import { TagTable } from './tags.schema';
import { UserTable } from './users.schema';

export const SummaryTable = t.pgTable(
  'summaries',
  {
    id: t.uuid('id').primaryKey().defaultRandom(),
    userId: t
      .uuid('user_id')
      .references(() => UserTable.id, { onDelete: 'cascade' })
      .notNull(),
    sourceChatId: t
      .uuid('source_chat_id')
      .references(() => ChatTable.id, { onDelete: 'set null' }),
    tagId: t
      .uuid('tag_id')
      .references(() => TagTable.id, { onDelete: 'set null' }),
    title: t.text('title').notNull(),
    overview: t.text('overview').notNull(),
    importantPoints: t.jsonb('important_points').notNull().$type<string[]>(),
    furtherReadings: t.jsonb('further_readings').$type<string[]>(),
    learningTips: t.jsonb('learning_tips').$type<string[]>().notNull(),
    mistakes: t
      .jsonb('mistakes')
      .$type<
        {
          original: string;
          correction: string;
          explanation: string;
          category: 'grammar' | 'word_choice' | 'spelling' | 'word_order';
        }[]
      >()
      .notNull(),
    isFeatured: t.boolean('is_featured').notNull().default(false),
    isArchived: t.boolean('is_archived').notNull().default(false),
    nextReviewAt: t.timestamp('next_review_at', { withTimezone: true }),
    lastReviewAt: t.timestamp('last_review_at', { withTimezone: true }),
    ...timestamps,
  },
  (table) => [
    t.index('summary_userId_idx').on(table.userId),
    t.unique('summary_sourceChatId_unique').on(table.sourceChatId),
    t.index('summary_tagId_idx').on(table.tagId),
  ],
);

export type InferSelectSummaryTable = InferSelectModel<typeof SummaryTable>;
export type InferInsertSummaryTable = InferInsertModel<typeof SummaryTable>;
