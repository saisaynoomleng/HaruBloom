import { streamAgent } from '@/lib/ai/agent-core';
import { SYSTEM_PROMPT } from '@/lib/ai/prompts/system-prompt';
import { auth } from '@/lib/auth';
import { env } from '@/lib/env/server';
import { createOpenAI } from '@ai-sdk/openai';
import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  NoObjectGeneratedError,
  NoOutputGeneratedError,
  toUIMessageStream,
  type UIMessage,
} from 'ai';
import { headers } from 'next/headers';
import { NextResponse, type NextRequest } from 'next/server';

export const maxDuration = 60;

const haru = createOpenAI({ apiKey: env.OPENAI_API_KEY });

const errorResponse = (status: number, error: string) => {
  return NextResponse.json({ error }, { status });
};

export async function POST(req: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return errorResponse(401, 'Unauthorized');
    }

    const { user } = session;

    const { messages }: { messages: UIMessage[] } = await req.json();

    const result = streamAgent({
      model: haru(env.MODEL_TIER_2),
      instructions: SYSTEM_PROMPT,
      messages: await convertToModelMessages(messages),
      maxSteps: 5,
      providerOptions: {
        strictJsonSchema: true,
        reasoningEffort: 'high',
        includeWebSearchSources: true,
      },
    });

    return createUIMessageStreamResponse({
      stream: toUIMessageStream({ stream: result.stream }),
    });
  } catch (error) {
    if (NoObjectGeneratedError.isInstance(error)) {
      console.error('text', error.text);
      console.error('usage', error.usage);
      console.error('stack', error.stack);
    }

    if (NoOutputGeneratedError.isInstance(error)) {
      console.error('No Output Generated Error', error);
    }

    console.error(error);
  }
}
