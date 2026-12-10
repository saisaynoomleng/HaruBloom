import { streamAgent } from '@/lib/ai/agent-core';
import { SYSTEM_PROMPT } from '@/lib/ai/system-prompts/system-prompt';
import { env } from '@/lib/env/server';
import { createOpenAI } from '@ai-sdk/openai';
import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  toUIMessageStream,
  type UIMessage,
} from 'ai';
import type { NextRequest } from 'next/server';

export const maxDuration = 60;

const haru = createOpenAI({ apiKey: env.OPENAI_API_KEY });

export async function POST(req: NextRequest) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamAgent({
    model: haru(env.MODEL_TIER_2),
    instructions: SYSTEM_PROMPT,
    messages: await convertToModelMessages(messages),
    maxSteps: 5,
    providerOptions: {
      strictJsonSchema: true,
    },
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  });
}
