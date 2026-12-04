import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
  validateUIMessages,
  type UIMessage,
} from 'ai';
import { NextResponse, type NextRequest } from 'next/server';
import {
  openai,
  type OpenAILanguageModelResponsesOptions,
} from '@ai-sdk/openai';
import { ChatPrompt } from '@/lib/ai/system-prompts/chat-promt';
import { getAllChats } from '@/actions/user/chat.action';
import db from '@/db';
import { ChatMessageTable } from '@/db/schema';

export const maxDuration = 30;

export async function POST(req: NextRequest) {
  try {
    const { message, chatId }: { message: UIMessage[]; chatId: string } =
      await req.json();

    const previousMessages = (await getAllChats()).data;

    const messages = [...previousMessages, message];

    const validateMessages = await validateUIMessages({
      messages,
    });

    const result = streamText({
      model: openai('gpt-5.4-mini'),
      messages: await convertToModelMessages(validateMessages),
      instructions: ChatPrompt,
      providerOptions: {
        openai: {
          reasoningEffort: 'high',
        } satisfies OpenAILanguageModelResponsesOptions,
      },
    });

    result.consumeStream();

    return createUIMessageStreamResponse({
      stream: toUIMessageStream({
        stream: result.stream,
        originalMessages: messages,
        onEnd: async ({ messages }) => {
          await db.insert(ChatMessageTable).values({
            chatId,
            content: messages,
          });
        },
      }),
    });
  } catch (error) {
    console.error('Chat API error', error);

    return NextResponse.json(
      {
        error: 'Failed to process chat response',
        detail: error instanceof Error ? error.message : 'Unkonw error',
      },
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      },
    );
  }
}
