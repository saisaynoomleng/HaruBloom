'use server';

import type { OpenAILanguageModelResponsesOptions } from '@ai-sdk/openai';
import {
  convertToModelMessages,
  generateText,
  Output,
  validateUIMessages,
} from 'ai';
import * as z from 'zod';
import { openai } from '@/ai/agents/agent-core';
import db from '@/db';
import { SummaryTable } from '@/db/schema';
import { env } from '@/lib/env/server';
import type { ActionResponse } from '@/lib/types';
import { getUserAuth } from '../../actions/auth.action';
import { summarizeAgentPrompt } from '../prompts/summarize.prompts';

const CreateSummaryInputSchema = z.object({
  chatId: z.uuid(),
  cefrLevel: z.enum(['a1', 'a2', 'b1', 'b2', 'c1', 'c2']).default('b2'),
});
type CreateSummaryInput = z.input<typeof CreateSummaryInputSchema>;

const CreateSummaryOutputSchema = z.object({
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

export const createSummary = async (
  data: CreateSummaryInput,
): Promise<ActionResponse> => {
  try {
    const authData = await getUserAuth();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized',
      };
    }

    const { user } = authData;

    const input = CreateSummaryInputSchema.safeParse(data);

    if (!input.success) {
      console.error(input.error.issues[0].message);

      return {
        success: false,
        errorMessage: 'Invalid request body',
      };
    }

    const inputData = input.data;

    const chat = await db.query.ChatTable.findFirst({
      columns: { id: true },
      with: {
        messages: {
          columns: {
            id: true,
            role: true,
            parts: true,
            metadata: true,
            seq: true,
          },
          orderBy: { seq: 'asc' },
        },
      },
      where: { id: inputData.chatId, userId: user.id },
    });

    if (!chat) {
      return {
        success: false,
        errorMessage: 'Chat not found',
      };
    }

    const validateMessage = await validateUIMessages({
      messages: chat.messages,
    });

    const result = await generateText({
      model: openai(env.MODEL_TIER_2),
      instructions: summarizeAgentPrompt,
      messages: await convertToModelMessages(validateMessage),
      output: Output.object({
        name: 'summarize_output',
        schema: CreateSummaryOutputSchema,
      }),
      providerOptions: {
        openai: {
          strictJsonSchema: true,
          reasoningEffort: 'medium',
        } satisfies OpenAILanguageModelResponsesOptions,
      },
    });

    const { output } = result;

    const content = {
      title: output.title,
      overview: output.overview,
      importantPoints: output.importantPoints,
      learningTips: output.learningTips,
      mistakes: output.mistakes,
    };

    const [summary] = await db
      .insert(SummaryTable)
      .values({
        userId: user.id,
        sourceChatId: chat.id,
        ...content,
      })
      .onConflictDoUpdate({
        target: SummaryTable.sourceChatId,
        set: {
          ...content,
          updatedAt: new Date(),
        },
      })
      .returning({ id: SummaryTable.id });

    if (!summary) {
      return {
        success: false,
        errorMessage: 'Cannot save summary right now, try again later.',
      };
    }

    return {
      success: true,
      message: 'Conversation summarized successfully',
    };
  } catch (error) {
    console.error('createSummary error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};
