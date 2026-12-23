import * as z from 'zod';

export const CriterionValues = [
  'task_completion',
  'organization',
  'grammar',
  'vocabulary',
  'errors_fixed',
  'meaning_kept',
  'correct_content',
  'language',
] as const;

export const RubricSchema = z.array(
  z.object({
    criterion: z.enum(CriterionValues),
    weight: z.number().int().min(1).max(100),
    description: z.string().min(1),
  }),
);
export type Rubric = z.infer<typeof RubricSchema>;

export const CriteriaScoresSchema = z.array(
  z.object({
    criterion: z.enum(CriterionValues),
    score: z.number().min(0).max(100),
    feedback: z.string().min(1),
  }),
);
export type CriteriaScores = z.infer<typeof CriteriaScoresSchema>;

export const RUBRICS = {
  writing: [
    {
      criterion: 'task_completion',
      weight: 30,
      description: 'Answers the prompt and covers every required point',
    },
    {
      criterion: 'organization',
      weight: 20,
      description: 'Ideas are in a logical order and connected',
    },
    {
      criterion: 'grammar',
      weight: 25,
      description: 'Accuracy and range of sentence structures',
    },
    {
      criterion: 'vocabulary',
      weight: 25,
      description: 'Range and correct use of words',
    },
  ],
  sentence_correction: [
    {
      criterion: 'errors_fixed',
      weight: 70,
      description: 'All errors in the original sentence are corrected',
    },
    {
      criterion: 'meaning_kept',
      weight: 30,
      description: 'The original meaning is unchanged',
    },
  ],
  short_answer: [
    {
      criterion: 'correct_content',
      weight: 80,
      description:
        'The answer is factually correct for the passage or question',
    },
    {
      criterion: 'language',
      weight: 20,
      description: 'The answer is understandable and mostly accurate',
    },
  ],
} satisfies Record<string, Rubric>;
