'use server';

import { generateText, type UIMessage } from 'ai';

import {
  openai,
  type OpenAILanguageModelResponsesOptions,
} from '@ai-sdk/openai';
import { GENERATE_TITLE_PROMPT } from '@/lib/ai/prompts/generate-title-prompt';
import { env } from '@/lib/env/server';

export const generateChatTitle = async (
  message: UIMessage,
): Promise<string | null> => {
  const text = message.parts
    .map((part) => (part.type === 'text' ? part.text : ''))
    .join(' ')
    .trim()
    .slice(0, 1_000);

  if (!text) return null;

  const result = await generateText({
    model: openai(env.MODEL_TIER_3),
    instructions: GENERATE_TITLE_PROMPT,
    prompt: text,
    providerOptions: {
      openai: {
        reasoningEffort: 'low',
        textVerbosity: 'low',
      } satisfies OpenAILanguageModelResponsesOptions,
    },
  });

  const title = result.text.trim().slice(0, 80);

  return title || null;
};
