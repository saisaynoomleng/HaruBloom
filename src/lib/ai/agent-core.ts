import { type OpenAILanguageModelResponsesOptions } from '@ai-sdk/openai';
import {
  generateText,
  stepCountIs,
  streamText,
  type LanguageModel,
  type ModelMessage,
  type ToolSet,
} from 'ai';

interface AgentArgs<TTools extends ToolSet = ToolSet> {
  model: LanguageModel;
  instructions: string;
  messages: ModelMessage[];
  maxSteps: number;
  providerOptions?: OpenAILanguageModelResponsesOptions;
  metadata?: {
    temperature?: number;
  };
  tools?: TTools;
}

export const runAgent = async ({
  model,
  instructions,
  messages,
  maxSteps,
  providerOptions,
  metadata,
  tools,
}: AgentArgs) => {
  const result = await generateText({
    model,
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
  model,
  instructions,
  messages,
  maxSteps,
  providerOptions,
  metadata,
  tools,
}: AgentArgs) => {
  return streamText({
    model,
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
