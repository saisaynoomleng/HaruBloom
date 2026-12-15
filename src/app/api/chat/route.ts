import { createOpenAI } from '@ai-sdk/openai';
import {
  convertToModelMessages,
  createIdGenerator,
  createUIMessageStreamResponse,
  NoObjectGeneratedError,
  NoOutputGeneratedError,
  toUIMessageStream,
  type UIMessage,
  validateUIMessages,
} from 'ai';
import { headers } from 'next/headers';
import { type NextRequest, NextResponse } from 'next/server';
import { streamAgent } from '@/ai/agents/agent-core';
import { generateChatTitle } from '@/ai/agents/generateChatTitle.action';
import {
  beginInTurn,
  completeAssistantMessage,
  ensureChatForUser,
  loadValidatedChatMessages,
  setChatTitleIfEmpty,
} from '@/ai/chat-store';
import { SYSTEM_PROMPT } from '@/ai/prompts/system-prompt';
import type { InferInsertChatTable } from '@/db/schema';
import { HaruTools } from '@/lib/ai/tools';
import { auth } from '@/lib/auth';
import { env } from '@/lib/env/server';
import { isUUID } from '@/lib/helper';

export const maxDuration = 60;

const haru = createOpenAI({ apiKey: env.OPENAI_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { user } = session;

    const body: {
      id: string;
      message: UIMessage;
      mode?: InferInsertChatTable['mode'];
      style?: InferInsertChatTable['style'];
    } = await req.json();

    const { id: chatId, message, mode, style } = body;

    if (!isUUID(chatId) || !message) {
      return NextResponse.json(
        { error: 'Invalid Request Body' },
        { status: 400 },
      );
    }

    const userMessage = await validateUIMessages({ messages: [message] })
      .then(([validated]) => validated)
      .catch(() => null);

    if (!userMessage) {
      return NextResponse.json({ error: 'Invalid message' }, { status: 400 });
    }

    const chat = await ensureChatForUser({
      userId: user.id,
      chatId,
      mode,
      style,
    });

    if (!chat) {
      return NextResponse.json({ error: 'Chat not found' }, { status: 404 });
    }

    const generateAssistantId = createIdGenerator({ prefix: 'msg', size: 16 });
    const assistantMessageId = generateAssistantId();
    await beginInTurn({
      userMessage,
      assistantMessageId,
      chatId,
    });

    const history = await loadValidatedChatMessages({ chatId });
    const messages = history.length > 0 ? history : [userMessage];

    const titlePromise = chat.title
      ? Promise.resolve(null)
      : generateChatTitle(userMessage).catch((error) => {
          console.error('Failed to generate a chat title', { chatId, error });
          return null;
        });

    const result = streamAgent({
      modelId: env.MODEL_TIER_2,
      instructions: SYSTEM_PROMPT,
      messages: await convertToModelMessages(messages),
      tools: HaruTools,
      maxSteps: 5,
      providerOptions: {
        strictJsonSchema: true,
        includeWebSearchSources: true,
      },
    });

    result.consumeStream();

    const userMessageId = [...messages]
      .reverse()
      .find((message) => message.role === 'user')?.id;

    return createUIMessageStreamResponse({
      stream: toUIMessageStream({
        stream: result.stream,
        originalMessages: messages,
        generateMessageId: () => assistantMessageId,
        messageMetadata: ({ part }) => {
          if (part.type === 'finish') {
            return {
              userMessageId,
            };
          }
        },

        onEnd: async ({ messages: finalMessages }) => {
          try {
            const assistantResponseMessage = finalMessages.at(-1);
            if (
              assistantResponseMessage?.role === 'assistant' &&
              assistantResponseMessage.id === assistantMessageId
            ) {
              await completeAssistantMessage({
                chatId,
                message: assistantResponseMessage,
              });
            }

            const title = await titlePromise;

            if (title) await setChatTitleIfEmpty({ chatId, title });
          } catch (error) {
            console.error('Failed to persist assistant message', {
              chatId,
              error,
            });
          }
        },

        onError: (error) => {
          console.error('Chat stream error', { chatId, error });
          return 'Haru had trouble answering, please try again.';
        },
      }),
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
