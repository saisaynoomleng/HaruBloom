'use client';

import React, { useState } from 'react';
import { useChat } from '@ai-sdk/react';
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from '@/components/ui/message-scroller';
import { clsx, twMerge } from 'cn';
import { useSearchParams } from 'next/navigation';
import { replaceUnderscore, toTitleCase } from '@/lib/formatter';
import EmptyChat from './EmptyChat';
import ChatForm from './ChatForm';
import { Loading } from '@/components/shared/Loading';
import { Button } from '@/components/ui/button';
import { IoStop } from 'react-icons/io5';
import UserBubble from './UserBubble';
import {
  Message,
  MessageContent,
  MessageFooter,
} from '@/components/ui/message';
import { Streamdown } from 'streamdown';
import { BsArrowClockwise } from 'react-icons/bs';
import { StreamdownComponents } from '@/components/shared/StreamdownComponents';
import { DefaultChatTransport, type UIMessage } from 'ai';
import { useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '@/lib/queryKeys';
import { CreateFlashCardButton } from '@/components/user/CreateFlashcardButton';
import type { ChatMode } from '@/lib/types';
import type { ChatUIMessage } from '@/lib/ai/types';
import { ToolActivity } from './ToolActivity';
import { StreamdownExternalLinkDialog } from '@/components/shared/StreamdownExternalLinkDialog';

type ChatWindowProps = {
  className?: string;
  id: string;
  initialMessages: ChatUIMessage[];
};

const ChatWindow = ({
  className,
  id,
  initialMessages,
}: ChatWindowProps): React.JSX.Element => {
  const searchParams = useSearchParams();
  const [text, setText] = useState<string>('');
  const queryClient = useQueryClient();

  const mode = searchParams.get('mode') ?? 'free_conversation';
  const style = searchParams.get('style') ?? 'gentle';

  const { messages, sendMessage, status, regenerate, error } =
    useChat<ChatUIMessage>({
      id,
      messages: initialMessages,
      transport: new DefaultChatTransport({
        api: '/api/chat',
        prepareSendMessagesRequest({ id, messages }) {
          return { body: { id, message: messages.at(-1), mode } };
        },
      }),
      onFinish: async () => {
        await queryClient.invalidateQueries({
          queryKey: queryKeys.user.chats.all,
        });
      },
    });

  const haruThinking = status === 'streaming' || status === 'submitted';
  const canSend = text.trim().length > 0 && !haruThinking;

  const onSend = (e: React.SubmitEvent) => {
    e.preventDefault();

    if (!canSend) return;

    sendMessage({ text });
    setText('');
  };

  return (
    <MessageScrollerProvider autoScroll>
      <div
        className={twMerge(
          clsx('relative flex h-full min-h-0 flex-col gap-y-2', className),
        )}
      >
        <div className="flex items-center justify-center gap-x-4 md:gap-x-6">
          <p className="dashboard-section rounded-lg px-4 py-2">
            Mode:{' '}
            <span className="text-accent font-semibold">
              {toTitleCase(replaceUnderscore(mode))}
            </span>
          </p>

          <p className="dashboard-section rounded-lg px-4 py-2">
            Style:{' '}
            <span className="text-accent font-semibold">
              {toTitleCase(replaceUnderscore(style))}
            </span>
          </p>
        </div>

        {messages.length === 0 ? (
          <EmptyChat />
        ) : (
          <MessageScroller className="min-h-0 flex-1">
            <MessageScrollerViewport className="h-full overflow-y-auto overscroll-contain">
              <MessageScrollerContent aria-busy={haruThinking}>
                {messages.map((message) => {
                  if (message.role === 'user')
                    return (
                      <UserBubble
                        key={message.id}
                        id={message.id}
                        parts={message.parts}
                      />
                    );

                  return (
                    <MessageScrollerItem
                      key={message.id}
                      messageId={message.id}
                    >
                      <Message align="start">
                        <MessageContent>
                          <ToolActivity parts={message.parts} />

                          {message.parts.map((part, i) => {
                            switch (part.type) {
                              case 'text':
                                return (
                                  <Streamdown
                                    key={`${message.id}-${i}`}
                                    isAnimating={haruThinking}
                                    className="md:text-fs-500"
                                    components={StreamdownComponents}
                                    linkSafety={{
                                      enabled: true,
                                      renderModal: (props) => (
                                        <StreamdownExternalLinkDialog
                                          {...props}
                                        />
                                      ),
                                    }}
                                  >
                                    {part.text}
                                  </Streamdown>
                                );
                            }
                          })}

                          <MessageFooter>
                            {error && (
                              <p className="text-destructive">
                                Oh no! An error occurred.
                              </p>
                            )}

                            <Button
                              size={'sm'}
                              variant={'outline'}
                              type="button"
                              disabled={haruThinking}
                              onClick={() => regenerate()}
                              className={clsx(haruThinking && 'hidden')}
                            >
                              <BsArrowClockwise />
                              <span>Retry</span>
                            </Button>

                            {status === 'ready' && (
                              <CreateFlashCardButton
                                chatId={id}
                                userMessageId={
                                  message.metadata?.userMessageId as string
                                }
                                assistantMessageId={message.id}
                                mode={mode as ChatMode}
                              />
                            )}
                          </MessageFooter>
                        </MessageContent>
                      </Message>
                    </MessageScrollerItem>
                  );
                })}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
        )}

        {haruThinking && (
          <div className="flex flex-col gap-y-4">
            <p className="flex items-end gap-x-1">
              Haru is thinking{' '}
              <span>
                <Loading />
              </span>
            </p>
            <Button
              variant={'destructive'}
              type="button"
              onClick={() => stop()}
              className="inline-block w-fit"
            >
              <IoStop aria-hidden />
            </Button>
          </div>
        )}

        <ChatForm
          loading={haruThinking}
          onSubmit={onSend}
          text={text}
          setText={setText}
          chatId={id}
        />
      </div>
    </MessageScrollerProvider>
  );
};

export default ChatWindow;
