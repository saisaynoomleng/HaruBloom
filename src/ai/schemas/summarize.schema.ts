import * as z from 'zod';

export const CreateSummaryOutputSchema = z.object({
  title: z.string().describe('Title of the whole conversation'),
  overview: z.string().describe('Overview of the whole conversation'),
  importantPoints: z
    .array(z.string().describe('important point'))
    .describe('Array of important points of the conversation'),
  learningTips: z
    .array(z.string())
    .describe('Array of learning tips for the user')
    .min(2)
    .max(3),
  mistakes: z
    .array(
      z.object({
        original: z.string().describe(`The learner's exact wrong sentence`),
        correction: z.string().describe(`The correct sentence.`),
        explanation: z
          .string()
          .describe('Explanation of the correction in one short line.'),
        category: z
          .enum(['grammar', 'word_choice', 'spelling', 'word_order'])
          .describe('Mistake category.'),
      }),
    )
    .describe("Array of user's mistakes during the chat"),
});
export type CreateSummaryOutputResult = z.infer<
  typeof CreateSummaryOutputSchema
>;

export const CreateSummaryInputSchema = z.object({
  chatId: z.uuid(),
  cefrLevel: z.enum(['a1', 'a2', 'b1', 'b2', 'c1', 'c2']).default('b2'),
});
export type CreateSummaryInput = z.input<typeof CreateSummaryInputSchema>;
