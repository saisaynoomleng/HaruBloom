import {
  createOpenAI,
  type OpenAILanguageModelResponsesOptions,
} from '@ai-sdk/openai';
import {
  generateText,
  stepCountIs,
  streamText,
  type LanguageModel,
  type ModelMessage,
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

export const haru = createOpenAI({ apiKey: env.OPENAI_API_KEY });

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
    model: haru(modelId),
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

// export const runAgentOutput = async ({
//   model,
//   instructions,
//   messages,
//   maxSteps = 5,
//   providerOptions,
//   metadata,
//   tools,
//   output,
// }: AgentArgs & { output: Output<any, any, any> }) => {
//   const result = await generateText({
//     model,
//     instructions,
//     messages,
//     stopWhen: stepCountIs(maxSteps),
//     providerOptions: {
//       openai: {
//         ...providerOptions,
//       } satisfies OpenAILanguageModelResponsesOptions,
//     },
//     temperature: metadata?.temperature ?? undefined,
//     tools,
//     output,
//   });
// };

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
    model: haru(modelId),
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
