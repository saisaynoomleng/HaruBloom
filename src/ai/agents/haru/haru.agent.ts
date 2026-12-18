import {
  convertToModelMessages,
  tool,
  ToolLoopAgent,
  type UIMessage,
} from 'ai';
import { env } from '@/lib/env/server';
import { streamAgent } from '../agent-core';
import { prompt } from './prompt';
import { utilityTools } from '@/ai/tools/utilities';
import * as z from 'zod';
import { VocabularyCoach } from '../vocabulary/vocabulary.agent';
import { generateVocabulary } from '../vocabulary/vocabulary.tools';

const createCoachTool = (
  description: string,
  coach: ToolLoopAgent<never, any>,
) =>
  tool({
    description,
    inputSchema: z.object({
      request: z
        .string()
        .describe('What the vocabulary coach should help with.'),
    }),
    execute: async ({ request }) => {
      return await coach.generate({ prompt: request });
    },
  });

export const Haru = async ({ messages }: { messages: UIMessage[] }) => {
  const result = streamAgent({
    modelId: env.MODEL_TIER_2,
    instructions: prompt,
    messages: await convertToModelMessages(messages),
    maxSteps: 5,
    providerOptions: {
      strictJsonSchema: true,
      includeWebSearchSources: true,
      reasoningEffort: 'medium',
    },
    tools: {
      // vocabularyCoach: createCoachTool(
      //   `Delegate all English vocabulary-related requests to this coach.

      //   This includes word meanings, definitions, pronunciation,
      //   examples, usage, vocabulary suggestions, comparisons,
      //   and translations.

      //   Use this coach instead of answering vocabulary questions yourself.`,
      //   VocabularyCoach,
      // ),
      generateVocabulary,
      ...utilityTools,
    },
  });

  return result;
};
