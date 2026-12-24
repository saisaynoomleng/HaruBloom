import type { InferInsertModel, InferSelectModel } from 'drizzle-orm';
import * as t from 'drizzle-orm/pg-core';
import * as z from 'zod';
import { timestamps } from './schema-helper';
import { UserTable } from './users.schema';

export const CEFRLevelValues = ['a1', 'a2', 'b1', 'b2', 'c1', 'c2'] as const;
export const CEFRLevelSourceValues = [
  'self_selected',
  'placement_test',
] as const;

export const cefrLevel = t.pgEnum('cefr_level', CEFRLevelValues);
export const cefrLevelSource = t.pgEnum(
  'cefr_level_source',
  CEFRLevelSourceValues,
);

export const CEFRLevelSchema = z.enum(CEFRLevelValues);
export const CEFRLevelSourceSchema = z.enum(CEFRLevelSourceValues);

export const CEFRTable = t.pgTable('cefr', {
  id: t.uuid('id').primaryKey().notNull().defaultRandom(),
  userId: t
    .uuid('user_id')
    .references(() => UserTable.id, { onDelete: 'cascade' })
    .notNull()
    .unique(),
  listening: cefrLevel('listening').notNull().default('a2'),
  reading: cefrLevel('reading').notNull().default('a2'),
  writing: cefrLevel('writing').notNull().default('a2'),
  speaking: cefrLevel('speaking').notNull().default('a2'),
  grammar: cefrLevel('grammar').notNull().default('a2'),
  vocabulary: cefrLevel('vocabulary').notNull().default('a2'),
  levelSource: cefrLevelSource('level_source')
    .notNull()
    .default('self_selected'),
  overallLevel: cefrLevel('overall_level').notNull().default('a2'),
  ...timestamps,
});

export type InferSelectCEFRTable = InferSelectModel<typeof CEFRTable>;
export type InferInsertCEFRTable = InferInsertModel<typeof CEFRTable>;
export type CEFRLevel = z.infer<typeof CEFRLevelSchema>;
export type CEFRLevelSource = z.infer<typeof CEFRLevelSourceSchema>;
