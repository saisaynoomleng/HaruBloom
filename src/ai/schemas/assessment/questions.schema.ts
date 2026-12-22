import * as z from 'zod';

export const CEFRLevelSchema = z.enum(['a1', 'a2', 'b1', 'b2', 'c1', 'c2']);
export const AssessmentSkillSchema = z.enum([
  'grammar',
  'vocabulary',
  'reading',
  'writing',
]);
const QuestionTypeSchema = z.enum([
  'multiple_choice',
  'fill_blank',
  'sentence_correction',
  'short_answer',
  'writing',
]);

const QuestionBaseSchema = z.object({
  key: z.string().min(1),
  skill: AssessmentSkillSchema,
  difficulty: CEFRLevelSchema,
  prompt: z.string().min(1),
  instructions: z.string().optional().nullable(),
  points: z.number().positive(),
  estimatedTimeSeconds: z.number().int().positive(),
});

const MultipleChoiceQuestionSchema = QuestionBaseSchema.extend({
  type: z.literal('multiple_choice'),
  options: z
    .array(
      z.object({
        key: z.string().min(1),
        text: z.string().min(1),
      }),
    )
    .min(2)
    .max(6),
  answerKey: z.object({
    correctOptionKey: z.string().min(1),
    explanation: z.string().min(1),
  }),
}).superRefine((question, ctx) => {
  const optionKeys = question.options.map((option) => option.key);

  if (new Set(optionKeys).size !== optionKeys.length) {
    ctx.addIssue({
      code: 'custom',
      path: ['options'],
      message: 'Option keys must be unique',
    });
  }

  if (!optionKeys.includes(question.answerKey.correctOptionKey)) {
    ctx.addIssue({
      code: 'custom',
      path: ['answerKey', 'correctOptionKey'],
      message: 'Correct option must reference an existing option.',
    });
  }
});

const FillBlankQuestionSchema = QuestionBaseSchema.extend({
  type: z.literal('fill_blank'),
  answerKey: z.object({
    acceptedAnswers: z.array(z.string().min(1)).min(1),
    caseSensitive: z.boolean().default(false),
    explanation: z.string().min(1),
  }),
});

const SentenceCorrectionSchema = QuestionBaseSchema.extend({
  type: z.literal('sentence_correction'),
  sentence: z.string().min(1),
  answerKey: z.object({
    correctedSentence: z.string().min(1),
    acceptedAnswers: z.array(z.string()).optional(),
    explanation: z.string().min(1),
  }),
  rubricKey: z.string().min(1),
});

const ShortAnswerQuestionSchema = QuestionBaseSchema.extend({
  type: z.literal('short_answer'),
  answerKey: z.object({
    expectedAnswer: z.string().min(1),
    keyPoints: z.array(z.string()).min(1),
  }),
  rubricKey: z.string().min(1),
});

const WritingQuestionSchema = QuestionBaseSchema.extend({
  type: z.literal('writing'),
  writingRequirements: z.object({
    minWords: z.number().int().positive(),
    maxWords: z.number().int().positive(),
  }),
  rubricKey: z.string().min(1),
});

export const QuestionSchema = z.discriminatedUnion('type', [
  MultipleChoiceQuestionSchema,
  FillBlankQuestionSchema,
  SentenceCorrectionSchema,
  ShortAnswerQuestionSchema,
  WritingQuestionSchema,
]);
export type AssessmentSkill = z.infer<typeof AssessmentSkillSchema>;
export type QuestionType = z.infer<typeof QuestionTypeSchema>;
export type Question = z.infer<typeof QuestionSchema>;
export type MulitpleChoiceQuestion = z.infer<
  typeof MultipleChoiceQuestionSchema
>;
export type FillBlankQuestion = z.infer<typeof FillBlankQuestionSchema>;
export type SentenceCorrectionQuestion = z.infer<
  typeof SentenceCorrectionSchema
>;
export type ShortAnswerQuestion = z.infer<typeof ShortAnswerQuestionSchema>;
export type WritingQuestion = z.infer<typeof WritingQuestionSchema>;
