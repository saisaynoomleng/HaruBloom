import * as z from 'zod';

const RubricScoreSchema = z.number().int().min(0).max(4);

const RubricLevelSchema = z.object({
  score: RubricScoreSchema,
  description: z.string().min(1),
});

const RubricCriterionSchema = z
  .object({
    key: z.string().min(1),
    name: z.string().min(1),
    description: z.string().min(1),
    weight: z.number().int().positive(),
    levels: z.array(RubricLevelSchema).length(5),
  })
  .superRefine((criterion, ctx) => {
    const scores = criterion.levels.map((level) => level.score);

    if (new Set(scores).size !== scores.length) {
      ctx.addIssue({
        code: 'custom',
        path: ['levels'],
        message: 'Each rubric score must be unique',
      });
    }

    for (let score = 0; score <= 4; score++) {
      if (!scores.includes(score)) {
        ctx.addIssue({
          code: 'custom',
          path: ['levels'],
          message: `Missing description for score: ${score}.`,
        });
      }
    }
  });

const RubricSchema = z
  .object({
    key: z.string().min(1),
    name: z.string().min(1),
    description: z.string().min(1),
    criteria: z.array(RubricCriterionSchema).min(1),
  })
  .superRefine((rubric, ctx) => {
    const keys = rubric.criteria.map((criterion) => criterion.key);

    if (new Set(keys).size !== keys.length) {
      ctx.addIssue({
        code: 'custom',
        path: ['criteria'],
        message: 'Criterion keys must be unique within a rubric',
      });
    }
  });

export const RubricCriterionEvaluationSchema = z.object({
  criterionKey: z.string().min(1),
  score: RubricScoreSchema,
  evidence: z.string().min(1),
  feedback: z.string().min(1),
});

export const RubricEvaluationSchema = z.object({
  criteria: z.array(RubricCriterionEvaluationSchema).min(1),
  overallFeedback: z.string().min(1),
});

export type RubricScore = z.infer<typeof RubricScoreSchema>;
export type RubricCriterion = z.infer<typeof RubricCriterionSchema>;
export type Rubric = z.infer<typeof RubricSchema>;
export type RubricEvaluation = z.infer<typeof RubricEvaluationSchema>;
