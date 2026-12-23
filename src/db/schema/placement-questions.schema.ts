import { type InferInsertModel, type InferSelectModel, sql } from 'drizzle-orm';
import * as t from 'drizzle-orm/pg-core';
import * as z from 'zod';
import type {
  CriteriaScores,
  Rubric,
} from '../../ai/schemas/placement/rubric.schema';
import { cefrLevel } from './cefr.schema';
import { PlacementAttemptTable } from './placement-attempts.schema';
import { PlacementPassageTable } from './placement-passages.schema';

export const PlacementQuestionSkillValues = [
  'grammar',
  'vocabulary',
  'writing',
  'sentence_correction',
  'reading',
] as const;

export const PlacementQuestionFormatValues = [
  'fill_blank',
  'short_answer',
  'multiple_choice',
  'writing',
  'sentence_correction',
] as const;

export const PlacementQuestionMultipleChoiceSchema = z.object({
  key: z.string().min(1),
  text: z.string().min(1),
});
export type PlacementQuestionMultipleChoice = z.infer<
  typeof PlacementQuestionMultipleChoiceSchema
>;

export const PlacementQuestionSkillSchema = z.enum(
  PlacementQuestionSkillValues,
);

export const PlacementQuestionFormatSchema = z.enum(
  PlacementQuestionFormatValues,
);

export const placementQuestionSkill = t.pgEnum(
  'placement_question_skill',
  PlacementQuestionSkillValues,
);

export const placementQuestionFormat = t.pgEnum(
  'placement_question_format',
  PlacementQuestionFormatValues,
);

export const PlacementQuestionTable = t.pgTable(
  'placement_questions',
  {
    id: t.uuid('id').notNull().primaryKey().defaultRandom(),
    attemptId: t
      .uuid('attempt_id')
      .references(() => PlacementAttemptTable.id, { onDelete: 'cascade' })
      .notNull(),
    passageId: t
      .uuid('passage_id')
      .references(() => PlacementPassageTable.id, { onDelete: 'cascade' }),
    position: t.smallint('position').notNull(),
    skill: placementQuestionSkill('skill').notNull(),
    cefrLevel: cefrLevel('cefr_level').notNull(),
    format: placementQuestionFormat('format').notNull(),
    prompt: t.text('prompt').notNull(),
    multipleChoiceOptions: t
      .jsonb('multiple_choice_options')
      .$type<PlacementQuestionMultipleChoice[]>(),
    acceptedAnswers: t.jsonb('accepted_answers').$type<string[]>(),
    rubric: t.jsonb('rubric').$type<Rubric>(),
    criteriaScores: t.jsonb('criteria_scores').$type<CriteriaScores>(),
    maxPoints: t.smallint('max_points').notNull(),
    userAnswer: t.text('user_answer'),
    answeredAt: t.timestamp('answered_at', { withTimezone: true }),
    awardedPoints: t.numeric('awarded_points', {
      mode: 'number',
      precision: 4,
      scale: 1,
    }),
    feedback: t.text('feedback'),
  },
  (table) => [
    t
      .uniqueIndex('attemptId_position_unique_idx')
      .on(table.attemptId, table.position),
    t.check('position_check', sql`${table.position} BETWEEN 1 AND 20`),
  ],
);

export type InferSelectPlacementQuestion = InferSelectModel<
  typeof PlacementQuestionTable
>;
export type InferInsertPlacementQuestion = InferInsertModel<
  typeof PlacementQuestionTable
>;
export type PlacementQuestionSkill = z.infer<
  typeof PlacementQuestionSkillSchema
>;
export type PlacementQuestionFormat = z.infer<
  typeof PlacementQuestionFormatSchema
>;
