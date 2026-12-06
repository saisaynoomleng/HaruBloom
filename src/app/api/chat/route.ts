import {
  convertToModelMessages,
  createIdGenerator,
  createUIMessageStreamResponse,
  stepCountIs,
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
import { isUUID } from '@/lib/helper';
import {
  beginInTurn,
  ensureChatForUser,
  loadValidatedPreviousMessages,
} from '@/lib/store/chat.store';
import { getUserAuth } from '@/actions/auth.action';
import { brandTools } from '@/lib/ai/tools';

export const maxDuration = 30;

const generateMessageId = createIdGenerator({ prefix: 'msg', size: 16 });

export async function POST(req: NextRequest) {
  try {
    const authData = await getUserAuth();

    if (!authData) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { messages }: { messages: UIMessage[] } = await req.json();

    const { user } = authData;

    // const body: unknown = await req.json();

    // if (!body || typeof body !== 'object') {
    //   return NextResponse.json(
    //     { error: 'Invalid Request Body' },
    //     { status: 400 },
    //   );
    // }

    // const { message, id: chatId } = body as {
    //   message: UIMessage[];
    //   id: string;
    // };

    // if (!isUUID(chatId)) {
    //   return NextResponse.json(
    //     { error: 'Invalid Request Body' },
    //     { status: 400 },
    //   );
    // }

    // const userMessage = await validateUIMessages({
    //   messages: [message],
    // })
    //   .then(([validated]) => validated)
    //   .catch(() => null);

    // if (
    //   !userMessage ||
    //   userMessage?.role !== 'user' ||
    //   userMessage?.id.length > 128
    // ) {
    //   return NextResponse.json({ error: 'Invalid message' }, { status: 400 });
    // }

    // const chat = await ensureChatForUser({ userId: user.id, chatId });
    // if (!chat) {
    //   return NextResponse.json({ error: 'Chat not found' }, { status: 404 });
    // }

    // const assistantMessageId = generateMessageId();
    // await beginInTurn({ chatId, userMessage, assistantMessageId });

    // const previousMessages = await loadValidatedPreviousMessages({ chatId });

    // const messages: UIMessage[] =
    //   previousMessages.length > 0 ? previousMessages : [userMessage];

    // const titlePromise = chat.title ? Promise.resolve(null) : 'hihi';

    const result = streamText({
      model: openai('gpt-5.4-mini'),
      messages: await convertToModelMessages(messages),
      instructions: ChatPrompt,
      tools: brandTools,
      stopWhen: stepCountIs(5),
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
        // originalMessages: messages,
        // generateMessageId: createIdGenerator({
        //   prefix: 'msg',
        //   size: 16,
        // }),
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
