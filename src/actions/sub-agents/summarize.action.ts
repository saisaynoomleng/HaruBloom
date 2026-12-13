'use server';

import { env } from '@/lib/env/server';
import { type OpenAILanguageModelResponsesOptions } from '@ai-sdk/openai';
import { getUserAuth } from '../auth.action';
import type { ActionResponse } from '@/lib/types';
import * as z from 'zod';
import db from '@/db';
import {
  SummaryTable,
  SummaryVocabJoinTable,
  VocabularyTable,
} from '@/db/schema';
import {
  convertToModelMessages,
  generateText,
  Output,
  validateUIMessages,
} from 'ai';
import { summarizeAgentPrompt } from '@/lib/ai/prompts/prompts';
import { haru } from '@/lib/ai/agent-core';
import { and, eq, inArray } from 'drizzle-orm';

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
  vocabulary: z
    .array(
      z.object({
        name: z
          .string()
          .describe(
            "The actual vocabulary, for eg. for 'apple' the name is 'apple'",
          ),
        definitionInEnglish: z
          .string()
          .describe('definition of the vocabulary in **plain** English'),
        definitionInBurmese: z
          .string()
          .describe('definition of the vocabulary in Burmese.'),
        phoneticInEnglish: z
          .string()
          .describe(
            ` 'The standard IPA (International Phonetic Alphabet) transcription of the vocabulary pronunciation. Example: /ˈæp.əl/ for "apple", /ˈbjuː.tɪ.fəl/ for "beautiful".'`,
          ),
        phoneticInBurmese: z
          .string()
          .describe(
            `A simplified pronunciation guide written using the learner’s native language script (Burmese for Burmese learners). It should approximate how the English word sounds, making it easy for non-English speakers to pronounce. Example: "apple" → "အဲပ်-ပလ်", "beautiful" → "ဗျူး-တီ-ဖုလ်".`,
          ),
        examples: z
          .array(z.string())
          .describe('Array of vocabulary example usage in real conversations')
          .min(2)
          .max(3),
      }),
    )
    .describe('Array of important vocabulary in whole conversation'),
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
      model: haru(env.MODEL_TIER_2),
      instructions: summarizeAgentPrompt,
      messages: await convertToModelMessages(validateMessage),
      tools: {
        webSearch: haru.tools.webSearch({
          externalWebAccess: true,
          searchContextSize: 'low',
        }),
      },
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

    const { output, sources } = result;

    const furtherReadings = sources.flatMap((source) =>
      source.type === 'source' && source.sourceType === 'url'
        ? [source.url]
        : [],
    );

    const content = {
      title: output.title,
      overview: output.overview,
      importantPoints: output.importantPoints,
      furtherReadings,
      learningTips: output.learningTips,
      mistakes: output.mistakes,
    };

    const summaryQuery = db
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

    const vocabularyQuery =
      output.vocabulary.length > 0
        ? db
            .insert(VocabularyTable)
            .values(
              output.vocabulary.map((vocab) => ({
                userId: user.id,
                name: vocab.name,
                phoneticInEnglish: vocab.phoneticInEnglish,
                phoneticInBurmese: vocab.phoneticInBurmese,
                definitionInEnglish: vocab.definitionInEnglish,
                definitionInBurmese: vocab.definitionInBurmese,
                examples: vocab.examples,
                addedBy: 'haru' as const,
              })),
            )
            .onConflictDoNothing()
            .returning({ id: VocabularyTable.id })
        : null;

    const [summaryResult] = await db.batch([
      summaryQuery,
      ...(vocabularyQuery ? [vocabularyQuery] : []),
    ]);

    const summary = summaryResult[0];

    if (!summary) {
      return {
        success: false,
        errorMessage: 'Cannot save summary right now, try again later.',
      };
    }

    if (output.vocabulary.length > 0) {
      const vocabulary = await db
        .select({
          id: VocabularyTable.id,
        })
        .from(VocabularyTable)
        .where(
          and(
            eq(VocabularyTable.userId, user.id),
            inArray(
              VocabularyTable.name,
              output.vocabulary.map((vocab) => vocab.name),
            ),
          ),
        );

      if (vocabulary.length > 0) {
        await db
          .insert(SummaryVocabJoinTable)
          .values(
            vocabulary.map((vocab) => ({
              summaryId: summary.id,
              vocabularyId: vocab.id,
            })),
          )
          .onConflictDoNothing();
      }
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
