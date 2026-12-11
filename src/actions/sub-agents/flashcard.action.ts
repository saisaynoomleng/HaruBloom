'use server';

import type { ActionResponse } from '@/lib/types';
import { getUserAuth } from '../auth.action';
import * as z from 'zod';
import {
  createOpenAI,
  type OpenAILanguageModelResponsesOptions,
} from '@ai-sdk/openai';
import { env } from '@/lib/env/server';
import db from '@/db';
import {
  ChatMessageTable,
  ChatTable,
  FlashcardExampleTable,
  FlashcardTable,
} from '@/db/schema';
import { generateText, Output, type UIMessage } from 'ai';
import { flashcardAgentPrompt } from '@/lib/ai/prompts/prompts';
import { and, eq, inArray } from 'drizzle-orm';

const FlashcardOutputSchema = z.object({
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

const FlashcardInputSchema = z.object({
  chatId: z.uuid(),
  userMesssageId: z.string(),
  assistantMessageId: z.string(),
  type: z.enum([
    'free_conversation',
    'grammar',
    'role-play',
    'vocabulary',
    'test_prep',
  ]),
});
export type FlashcardInputType = z.input<typeof FlashcardInputSchema>;

const flashcardAgent = createOpenAI({ apiKey: env.OPENAI_API_KEY });

export const createFlashcard = async ({
  chatId,
  userMesssageId,
  assistantMessageId,
}: FlashcardInputType): Promise<ActionResponse> => {
  try {
    const authData = await getUserAuth();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized',
      };
    }

    const { user } = authData;

    const result = FlashcardInputSchema.safeParse({
      chatId,
      userMesssageId,
      assistantMessageId,
    });

    if (!result.success) {
      return {
        success: false,
        errorMessage: 'Invalid request body',
      };
    }

    const input = result.data;

    const chat = await db.query.ChatTable.findFirst({
      where: { id: input.chatId, userId: user.id },
    });

    if (!chat) {
      return {
        success: false,
        errorMessage: 'Chat not found',
      };
    }

    const messages = await db
      .select({
        id: ChatMessageTable.id,
        role: ChatMessageTable.role,
        parts: ChatMessageTable.parts,
      })
      .from(ChatMessageTable)
      .where(
        and(
          eq(ChatMessageTable.chatId, chat.id),
          inArray(ChatMessageTable.id, [
            input.userMesssageId,
            input.assistantMessageId,
          ]),
        ),
      );

    const userMessage = messages.find(
      (message) => message.id === input.userMesssageId,
    );

    const assistantMessage = messages.find(
      (message) => message.id === input.assistantMessageId,
    );

    if (
      !userMessage ||
      !assistantMessage ||
      userMessage.role !== 'user' ||
      assistantMessage.role !== 'assistant'
    ) {
      return {
        success: false,
        errorMessage: 'Invalid messages',
      };
    }

    const generateIncomingText = (parts: UIMessage['parts']) => {
      return parts
        .filter((part) => part.type === 'text')
        .map((part) => part.text)
        .join('\n');
    };

    const question = generateIncomingText(userMessage.parts);
    const answer = generateIncomingText(assistantMessage.parts);

    if (!question.trim() || !answer.trim()) {
      return {
        success: false,
        errorMessage: 'Messages do not contain texts',
      };
    }

    const { output } = await generateText({
      model: flashcardAgent(env.MODEL_TIER_2),
      instructions: flashcardAgentPrompt,
      prompt: `
      Create English learning flashcard.

      Learner's question:
      ${question}

      Assistant's answer:
      ${answer}
      `,
      output: Output.object({
        name: 'Flashcard output',
        schema: FlashcardOutputSchema,
      }),
      providerOptions: {
        openai: {
          reasoningEffort: 'high',
          strictJsonSchema: true,
        } satisfies OpenAILanguageModelResponsesOptions,
      },
    });

    const [flashcard] = await db
      .insert(FlashcardTable)
      .values({
        userId: user.id,
        question: output.question,
        answer: output.answer,
        type: input.type,
        difficulty: output.difficulty,
        explanation: output.explanation,
        sourceChatId: input.chatId,
        sourceAssistantMessageId: input.assistantMessageId,
        sourceUserMessageId: input.userMesssageId,
      })
      .returning({ id: FlashcardTable.id });

    await db.insert(FlashcardExampleTable).values(
      output.examples.map((example) => ({
        flashcardId: flashcard.id,
        text: example,
      })),
    );

    return {
      success: true,
      message: 'Flashcard created!',
    };
  } catch (error) {
    console.error('createFlashcard error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};
