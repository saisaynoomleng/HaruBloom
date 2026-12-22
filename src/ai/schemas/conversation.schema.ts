import * as z from 'zod';

export const rolePlayInput = z.object({
  topic: z
    .string()
    .nullable()
    .default(null)
    .describe(
      'The role-play topic or scenario. Null means the model chooses one.',
    ),
});

export const rolePlayOutput = z.object({
  answer: z
    .string()
    .describe('The natural conversational response to the learner.'),
  correctedWay: z
    .string()
    .nullable()
    .describe(
      'A naturally corrected version of the learner sentence. Null if no correction is needed.',
    ),
  grammaticalCorrection: z
    .array(
      z.object({
        original: z.string().describe('The incorrect phrase or sentence.'),
        corrected: z.string().describe('The corrected phrase or sentence.'),
        explanation: z
          .string()
          .describe('A concise explanation of the grammatical mistake.'),
      }),
    )
    .describe('Specific grammatical mistakes made by the learner.'),
  followUp: z
    .array(z.string())
    .describe('Natural follow-up questions related to the conversation.'),
});
export type RolePlayOutputResult = z.infer<typeof rolePlayOutput>;
