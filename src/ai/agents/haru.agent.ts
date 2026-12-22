import { convertToModelMessages, type UIMessage } from 'ai';
import { env } from '@/lib/env/server';
import { streamAgent } from './agent-core';
import { prompt } from '../prompts/haru-agent.prompts';
import { HaruTools } from '@/ai/tools';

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
    // tools: HaruTools,
  });

  return result;
};
