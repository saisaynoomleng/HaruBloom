'use client';

import React, { useRef, useState } from 'react';
import { useChat, type UIMessage } from '@ai-sdk/react';
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from '@/components/ui/message-scroller';
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty';
import { IoMdChatbubbles } from 'react-icons/io';
import {
  Message,
  MessageContent,
  MessageFooter,
} from '@/components/ui/message';
import { Bubble, BubbleContent } from '@/components/ui/bubble';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from '@/components/ui/input-group';
import { IoSend, IoStop } from 'react-icons/io5';
import { Button } from '@/components/ui/button';
import { Streamdown } from 'streamdown';
import { Loading } from '@/components/shared/Loading';
import { BsArrowClockwise } from 'react-icons/bs';
import { clsx, twMerge } from 'cn';
import { DefaultChatTransport } from 'ai';
import { useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '@/lib/queryKeys';

type ChatWindowProps = {
  className?: string;
  id: string;
  initialMessages: UIMessage[];
};

export const ChatWindow = ({
  className,
  id,
  initialMessages,
}: ChatWindowProps): React.JSX.Element => {
  const queryClient = useQueryClient();
  const [text, setText] = useState<string>('');
  const { messages, sendMessage, status, stop, regenerate, error } = useChat({
    id,
    messages: initialMessages,
    transport: new DefaultChatTransport({
      api: '/api/chat',
      // prepareSendMessagesRequest({ messages, id }) {
      //   return { body: { id, message: messages[messages.length - 1] } };
      // },
    }),
    onFinish: async () => {
      void queryClient.invalidateQueries({
        queryKey: queryKeys.user.chats.all,
      });
    },
  });
  const formRef = useRef<HTMLFormElement>(null);

  const assistantLoading = status === 'submitted' || status === 'streaming';
  const canSend = text.trim().length > 0 && !assistantLoading;

  const onSubmit = (e: React.SubmitEvent) => {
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
        <div className="flex items-center justify-center gap-x-4 md:gap-x-8">
          <p className="dashboard-section rounded-sm p-2">
            Mode: <span className="text-accent font-semibold">Free Bloom</span>
          </p>

          <p className="dashboard-section rounded-sm p-2">
            Style:{' '}
            <span className="text-accent font-semibold">Soft Breeze</span>
          </p>
        </div>
        {messages.length === 0 ? (
          <Empty className="h-full">
            <EmptyHeader>
              <EmptyMedia
                variant="icon"
                className="bg-accent size-10 rounded-lg"
              >
                <IoMdChatbubbles aria-hidden />
              </EmptyMedia>
              <EmptyTitle>What should we practice today?</EmptyTitle>
              <EmptyDescription>
                Ask Haru anything about English. Practice speaking, learn new
                vocabulary, or improve your grammar. Make mistakes, ask
                questions, and learn at your own pace.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <MessageScroller className="min-h-0 flex-1">
            <MessageScrollerViewport className="h-full overflow-y-auto overscroll-contain">
              <MessageScrollerContent aria-busy={assistantLoading}>
                {messages.map((message) => {
                  if (message.role === 'user') {
                    return (
                      <MessageScrollerItem
                        key={message.id}
                        messageId={message.id}
                      >
                        <Message align="end">
                          <MessageContent>
                            <Bubble
                              align="end"
                              variant={'default'}
                              className="rounded-lg"
                            >
                              {message.parts.map(
                                (part, i) =>
                                  part.type === 'text' && (
                                    <BubbleContent key={`${message.id}-${i}`}>
                                      {part.text}
                                    </BubbleContent>
                                  ),
                              )}
                            </Bubble>
                            <MessageFooter></MessageFooter>
                          </MessageContent>
                        </Message>
                      </MessageScrollerItem>
                    );
                  }

                  return (
                    <MessageScrollerItem
                      key={message.id}
                      messageId={message.id}
                    >
                      <Message align="start">
                        <MessageContent>
                          {message.parts.map((part, i) => {
                            switch (part.type) {
                              case 'text':
                                return (
                                  <Streamdown
                                    key={`${message.id}-${i}`}
                                    isAnimating={assistantLoading}
                                    className="md:text-fs-500"
                                  >
                                    {part.text}
                                  </Streamdown>
                                );

                              case 'tool-dateTime': {
                                return (
                                  <p key={`${message.id}-${i}`}>
                                    {JSON.stringify(part.output)}
                                  </p>
                                );
                              }
                            }
                          })}
                          <MessageFooter>
                            {error && (
                              <>
                                <p className="text-destructive">
                                  An error occurred.
                                </p>
                              </>
                            )}
                            <Button
                              size={'sm'}
                              variant={'outline'}
                              type="button"
                              disabled={assistantLoading}
                              onClick={() => regenerate()}
                              className={clsx(assistantLoading && 'hidden')}
                            >
                              <BsArrowClockwise />
                              <span>Retry</span>
                            </Button>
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

        {assistantLoading && (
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

        <form
          noValidate
          onSubmit={onSubmit}
          ref={formRef}
          className="mt-auto w-full shrink-0 pt-4"
        >
          <InputGroup>
            <InputGroupTextarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Want to talk about your previous trip?"
              className="text-fs-500 p-3"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  formRef.current?.requestSubmit();
                }
              }}
            />

            <InputGroupAddon align={'block-end'} className="p-2">
              <InputGroupButton asChild className="ml-auto">
                {assistantLoading ? (
                  <Button
                    variant={'destructive'}
                    type="button"
                    onClick={() => stop()}
                  >
                    <IoStop aria-hidden />
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    disabled={status !== 'ready'}
                    className="size-10"
                  >
                    <IoSend aria-hidden />
                    <span className="sr-only">send</span>
                  </Button>
                )}
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        </form>
      </div>
    </MessageScrollerProvider>
  );
};
