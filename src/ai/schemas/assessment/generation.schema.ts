import { difficulty } from '@/db/schema';
import * as z from 'zod';
import { AssessmentSkillSchema, CEFRLevelSchema } from './questions.schema';

const ReadingPassageSchema = z.object({
  key: z.string().min(1),
  title: z.string().min(1),
  content: z.string().min(1),
  difficulty: CEFRLevelSchema,
});

const AssessmentSectionSchema = z.object({
  key: z.string().min(1),
  skill: AssessmentSkillSchema,
  title: z.string().min(1),
  instructions: z.string().min(1),
  estimatedTimeSeconds: z.number().int().positive(),
  questionKeys: z.array(z.string().min(1)).min(1),
});
