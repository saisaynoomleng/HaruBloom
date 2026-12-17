import {
  createOpenAI,
  type OpenAILanguageModelResponsesOptions,
} from '@ai-sdk/openai';
import {
  generateText,
  type ModelMessage,
  stepCountIs,
  streamText,
  type ToolSet,
} from 'ai';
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
