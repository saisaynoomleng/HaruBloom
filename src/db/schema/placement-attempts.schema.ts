import { type InferInsertModel, type InferSelectModel, sql } from 'drizzle-orm';
import * as t from 'drizzle-orm/pg-core';
import * as z from 'zod';
import { CEFRLevelSchema, cefrLevel } from './cefr.schema';
import { timestamps } from './schema-helper';
import { UserTable } from './users.schema';

export const PlacementAttemptStatusValues = [
  'generating',
  'in_progress',
  'submitted',
  'grading',
  'graded',
  'generation_failed',
  'grading_failed',
] as const;

export const PlacementAttemptStatusSchema = z.enum(
  PlacementAttemptStatusValues,
);
export const placementAttemptStatus = t.pgEnum(
  'placement_attempt_status',
  PlacementAttemptStatusValues,
);

export const SkillResultSchema = z.object({
  level: CEFRLevelSchema,
  score: z.number().min(0).max(100),
});

export const PlacementAttemptSkillResultSchema = z.object({
  grammar: SkillResultSchema,
  vocabulary: SkillResultSchema,
  sentenceCorrection: SkillResultSchema,
  writing: SkillResultSchema,
  reading: SkillResultSchema,
});
export type PlacementAttemptSkillResult = z.infer<
  typeof PlacementAttemptSkillResultSchema
>;

export const PlacementAttemptTable = t.pgTable(
  'placement_attempts',
  {
    id: t.uuid('id').notNull().primaryKey().defaultRandom(),
    userId: t
      .uuid('user_id')
      .references(() => UserTable.id, { onDelete: 'cascade' })
      .notNull(),
    status: placementAttemptStatus('status').notNull(),
    currentPosition: t.smallint('current_position').notNull().default(1),
    startedAt: t.timestamp('started_at', { withTimezone: true }),
    deadlineAt: t.timestamp('deadline_at', { withTimezone: true }),
    submittedAt: t.timestamp('submitted_at', { withTimezone: true }),
    gradedAt: t.timestamp('graded_at', { withTimezone: true }),
    overallScore: t.numeric('overall_score', {
      mode: 'number',
      precision: 5,
      scale: 2,
    }),
    overallLevel: cefrLevel('overall_level'),
    skillResult: t.jsonb('skill_result').$type<PlacementAttemptSkillResult>(),
    overallFeedback: t.text('overall_feedback'),
    generationModel: t.varchar('generation_model', { length: 50 }).notNull(),
    gradingModel: t.varchar('grading_model', { length: 50 }),
    promptVersion: t.varchar('prompt_version', { length: 20 }).notNull(),
    ...timestamps,
  },
  (table) => [
    t.uniqueIndex('attempt_userId_unique_idx').on(table.userId),
    t.index('attempt_userId_idx').on(table.userId),
    t.check('deadline_check', sql`${table.deadlineAt} > ${table.startedAt}`),
  ],
);

export type InferSelectPlacementAttemptTable = InferSelectModel<
  typeof PlacementAttemptTable
>;
export type InferInsertPlacementAttemptTable = InferInsertModel<
  typeof PlacementAttemptTable
>;
export type PlacementAttemptStatus = z.infer<
  typeof PlacementAttemptStatusSchema
>;
