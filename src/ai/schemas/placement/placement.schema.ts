import * as z from 'zod';
import { PlacementQuestionMultipleChoiceSchema } from '@/db/schema/placement-questions.schema';

const MultipleChoiceOptionKeySchema = z.enum(['a', 'b', 'c', 'd']);
const PositionSchema = z
  .number()
  .int()
  .describe('The position given in the prompt');
const promptSchema = (desc: string) => z.string().min(1).describe(desc);

const MultipleChoiceQuestionSchema = z.object({
  position: PositionSchema,
  prompt: promptSchema('The question shown to the learner'),
  options: z
    .array(
      PlacementQuestionMultipleChoiceSchema.extend({
        key: MultipleChoiceOptionKeySchema,
      }),
    )
    .length(4),
  correctKey: MultipleChoiceOptionKeySchema.describe(
    'key of the only correct option',
  ),
});

const ShortAnswerQuestionSchema = z.object({
  position: PositionSchema,
  prompt: promptSchema('An open question about the passage'),
  acceptedAnswers: z
    .array(z.string().min(1))
    .min(1)
    .describe('Sample correct answers, used by the grader'),
});

const FillBlankQuestionSchema = z.object({
  position: PositionSchema,
  prompt: promptSchema(
    'Fill in the blank question for the learner with exactly one blank. For eg: She ___(go) to the clinic every Monday.',
  ),
  acceptedAnswers: z
    .array(z.string().min(1))
    .min(1)
    .describe('Sample correct answers, used by the grader'),
});

const CorrectionQuestionSchema = z.object({
  position: PositionSchema,
  prompt: promptSchema('Short sentence with errors'),
  acceptedAnswers: z
    .array(z.string().min(1))
    .min(1)
    .describe('Sample correct answers, used by the grader'),
});

const WritingQuestionSchema = z.object({
  position: PositionSchema,
  prompt: promptSchema(
    'Writing question with a specific topic for the learner',
  ),
});

export const PlacementPassageSchema = z.object({
  passage: z.string().min(1).describe('The reading passage'),
  multipleChoice: z.array(MultipleChoiceQuestionSchema).length(2),
  shortAnswer: ShortAnswerQuestionSchema,
});

export const PlacementGrammarSchema = z.object({
  multipleChoice: z.array(MultipleChoiceQuestionSchema).length(2),
  fillBlank: z.array(FillBlankQuestionSchema).length(3),
});

export const PlacementVocabularySchema = z.object({
  multipleChoice: z.array(MultipleChoiceQuestionSchema).length(2),
  fillBlank: z.array(FillBlankQuestionSchema).length(2),
});

export const PlacementCorrectionSchema = z.object({
  questions: z.array(CorrectionQuestionSchema).length(3),
});

export const PlacementWritingSchema = z.object({
  question: WritingQuestionSchema,
});

export const PlacementTestSchema = z.object({
  reading: z
    .array(PlacementPassageSchema)
    .length(2)
    .describe('Passage 1 first, then passage 2'),
  writing: z.array(PlacementWritingSchema).length(2),
  grammar: PlacementGrammarSchema,
  vocabulary: PlacementVocabularySchema,
  sentenceCorrection: PlacementCorrectionSchema,
});
