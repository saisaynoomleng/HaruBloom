import { openai } from '@/ai/agents/agent-core';
import { suggestVocabularyPrompt } from '@/ai/prompts/vocabulary.prompts';
import {
  suggestVocabularyInput,
  suggestVocabularyOutput,
} from '@/ai/schemas/vocabulary.schema';
import { env } from '@/lib/env/server';
import type { OpenAILanguageModelResponsesOptions } from '@ai-sdk/openai';
import { generateText, Output, tool } from 'ai';

export const suggestVocabulary = tool({
  description: `Suggest vocabulary words that the user should learn.

  Use this tool when:
  - The user asks for vocabulary recommendations.
  - The user wants to discover new words.
  - The user wants vocabulary suitable for their CEFR level.

  This tool only suggests vocabulary words.
  It does not generate detailed vocabulary definitions.`,
  inputSchema: suggestVocabularyInput,
  execute: async ({ level }) => {
    const result = await generateText({
      model: openai(env.MODEL_TIER_2),
      instructions: suggestVocabularyPrompt,
      prompt: `Generate vocabulary suggestion for the current CEFR level ${level}, if the level is null, default to b2.`,
      output: Output.object({
        name: 'suggest_vocabulary_output',
        schema: suggestVocabularyOutput,
      }),
      providerOptions: {
        openai: {
          strictJsonSchema: true,
          reasoningEffort: 'low',
        } satisfies OpenAILanguageModelResponsesOptions,
      },
    });

    return result.output;
  },
});
