import type { OpenAILanguageModelResponsesOptions } from '@ai-sdk/openai';
import { generateText, Output, stepCountIs } from 'ai';
import { env } from '@/lib/env/server';
import { PlacementBlueprintSchema } from '../schemas/placement/blueprint.schema';
import { openai } from './agent-core';

export const PlacementAgent = async () => {
  const result = await generateText({
    model: openai(env.MODEL_TIER_2),
    instructions: ``,
    prompt: ``,
    output: Output.object({
      name: 'placement_question',
      schema: PlacementBlueprintSchema,
    }),
    stopWhen: stepCountIs(1),
    providerOptions: {
      openai: {
        strictJsonSchema: true,
        reasoningEffort: 'medium',
      } satisfies OpenAILanguageModelResponsesOptions,
    },
  });

  return result.output;
};
