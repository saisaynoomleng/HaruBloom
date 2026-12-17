import * as z from 'zod';

export const OutputSchema = z.object({
  question: z
    .string()
    .min(5)
    .describe('A clear, concise educational question for the flashcard.'),
  answer: z
    .string()
    .min(1)
    .describe('A direct and accurate answer to the question.'),
  difficulty: z
    .enum(['beginner', 'intermediate', 'advanced'])
    .describe("Difficulty level aligned with the learner's CEFR level."),
  explanation: z
    .string()
    .min(1)
    .describe(
      'A clear explanation that helps the learner understand the answer.',
    ),
  examples: z
    .array(z.string().min(1))
    .min(2)
    .max(3)
    .describe('Two or three practical examples demonstrating the concept.'),
});

export const InputSchema = z.object({
  chatId: z.uuid(),
  userMessageId: z.string(),
  assistantMessageId: z.string(),
  mode: z
    .enum([
      'free_conversation',
      'grammar',
      'role_play',
      'vocabulary',
      'test_prep',
    ])
    .default('free_conversation'),
});
export type InputType = z.input<typeof InputSchema>;
