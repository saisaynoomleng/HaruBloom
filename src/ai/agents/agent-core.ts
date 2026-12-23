import {
  createOpenAI,
  type OpenAILanguageModelResponsesOptions,
} from '@ai-sdk/openai';
import {
  generateText,
  type ModelMessage,
  Output,
  stepCountIs,
  streamText,
  type ToolSet,
} from 'ai';
import type * as z from 'zod';
import { env } from '../../lib/env/server';

interface AgentArgs<TTools extends ToolSet = ToolSet> {
  instructions: string;
  messages: ModelMessage[];
  maxSteps?: number;
  providerOptions?: OpenAILanguageModelResponsesOptions;
  metadata?: {
    temperature?: number;
  };
  tools?: TTools;
  modelId: string;
}

interface RunToolGenerationArgs {
  modelId?: string;
  instructions: string;
  prompt: string;
  providerOptions?: OpenAILanguageModelResponsesOptions;
  metadata?: {
    temperature?: number;
  };
  output: z.ZodType;
}

export const openai = createOpenAI({ apiKey: env.OPENAI_API_KEY });

export const runAgent = async ({
  modelId,
  instructions,
  messages,
  maxSteps = 5,
  providerOptions,
  metadata,
  tools,
}: AgentArgs) => {
  const result = await generateText({
    model: openai(modelId),
    instructions,
    messages,
    tools,
    stopWhen: stepCountIs(maxSteps),
    providerOptions: {
      openai: {
        ...providerOptions,
      } satisfies OpenAILanguageModelResponsesOptions,
    },
    temperature: metadata?.temperature ?? undefined,
  });

  return { text: result.text, steps: result.steps };
};

export const streamAgent = ({
  instructions,
  messages,
  maxSteps = 5,
  providerOptions,
  metadata,
  tools,
  modelId,
}: AgentArgs) => {
  return streamText({
    model: openai(modelId),
    instructions,
    messages,
    tools,
    stopWhen: stepCountIs(maxSteps),
    providerOptions: {
      openai: {
        ...providerOptions,
      } satisfies OpenAILanguageModelResponsesOptions,
    },
    temperature: metadata?.temperature ?? undefined,
  });
};

export const runToolGeneration = async ({
  modelId = env.MODEL_TIER_2,
  instructions,
  prompt,
  output,
  providerOptions,
}: RunToolGenerationArgs) => {
  const result = await generateText({
    model: openai(modelId),
    instructions,
    prompt,
    output: Output.object({
      schema: output,
    }),
    providerOptions: {
      openai: {
        strictJsonSchema: true,
        reasoningEffort: 'low',
        ...providerOptions,
      } satisfies OpenAILanguageModelResponsesOptions,
    },
    stopWhen: stepCountIs(1),
  });

  return result.output;
};
