import type { InferInsertModel, InferSelectModel } from 'drizzle-orm';
import * as t from 'drizzle-orm/pg-core';
import { timestamps } from './schema-helper';
import { UserTable } from './users.schema';
import * as z from 'zod';

export const CEFRLevelValues = ['a1', 'a2', 'b1', 'b2', 'c1', 'c2'] as const;
export const cefrLevel = t.pgEnum('cefr_level', CEFRLevelValues);

export const CEFRLevelSchema = z.enum(CEFRLevelValues);

export const CEFRTable = t.pgTable('cefr', {
  id: t.uuid('id').primaryKey().notNull().defaultRandom(),
  userId: t
    .uuid('user_id')
    .references(() => UserTable.id, { onDelete: 'cascade' })
    .notNull()
    .unique(),
  listening: cefrLevel('listening').notNull().default('a1'),
  reading: cefrLevel('reading').notNull().default('a1'),
  writing: cefrLevel('writing').notNull().default('a1'),
  speaking: cefrLevel('speaking').notNull().default('a1'),
  lastAccessAt: t.timestamp('last_access_at', { withTimezone: true }).notNull(),
  ...timestamps,
});

export type InferSelectCEFRTable = InferSelectModel<typeof CEFRTable>;
export type InferInsertCEFRTable = InferInsertModel<typeof CEFRTable>;
export type CEFRLevel = z.infer<typeof CEFRLevelSchema>;
