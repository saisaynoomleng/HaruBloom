'server-only';

import { generateText, type UIMessage } from 'ai';
import { env } from '../env/server';
import { GENERATE_TITLE_PROMPT } from './prompts/generate-title-prompt';
import {
  openai,
  type OpenAILanguageModelResponsesOptions,
} from '@ai-sdk/openai';

export const getMessageText = (message: UIMessage): string => {
  return message.parts
    .map((part) => (part.type === 'text' ? part.text : ''))
    .join(' ')
    .trim();
};

export const generateChatTitle = async (
  message: UIMessage,
): Promise<string | null> => {
  const text = getMessageText(message).slice(0, 1_000);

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
