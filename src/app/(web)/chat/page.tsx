'use client';

import { Bounded } from '@/components/shared/Bounded';
import React, { useRef, useState } from 'react';
import { useChat } from '@ai-sdk/react';
import {
  MessageScroller,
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
  InputGroupText,
  InputGroupTextarea,
} from '@/components/ui/input-group';
import { IoSend, IoStop } from 'react-icons/io5';
import { Button } from '@/components/ui/button';
import { Streamdown } from 'streamdown';
import { Loading } from '@/components/shared/Loading';
import { BsArrowClockwise } from 'react-icons/bs';

const ChatPage = (): React.JSX.Element => {
  const [text, setText] = useState<string>('');
  const { messages, sendMessage, status, stop, regenerate } = useChat();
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
    <Bounded
      as={'main'}
      spacing="lg"
      isCentered
      size="md"
      className="min-h-dvh"
    >
      <MessageScrollerProvider autoScroll>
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
          <MessageScroller>
            <MessageScrollerViewport>
              <MessageScrollerContent aria-busy={assistantLoading} className="">
                {messages.map((message) => {
                  // user
                  if (message.role === 'user') {
                    return (
                      <MessageScrollerItem
                        key={message.id}
                        scrollAnchor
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
                            <MessageFooter>
                              <Button
                                variant={'outline'}
                                type="button"
                                disabled={assistantLoading}
                                onClick={() => regenerate}
                              >
                                <BsArrowClockwise />
                              </Button>
                            </MessageFooter>
                          </MessageContent>
                        </Message>
                      </MessageScrollerItem>
                    );
                  }

                  // assistant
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
                                  >
                                    {part.text}
                                  </Streamdown>
                                );
                            }
                          })}
                        </MessageContent>
                      </Message>
                    </MessageScrollerItem>
                  );
                })}
              </MessageScrollerContent>
            </MessageScrollerViewport>
          </MessageScroller>
        )}
      </MessageScrollerProvider>

      {assistantLoading && (
        <div className="flex flex-col gap-y-4">
          <p>
            Haru is thinking...{' '}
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

      <form noValidate onSubmit={onSubmit} ref={formRef}>
        <InputGroup>
          <InputGroupTextarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Want to talk about your previous trip?"
            className="p-3"
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                formRef.current?.requestSubmit();
              }
            }}
          />

          <InputGroupAddon align={'block-end'} className="p-2">
            <InputGroupText className="rounded-sm border p-2">
              Mode:{' '}
              <span className="text-accent font-semibold">Free Bloom</span>
            </InputGroupText>

            <InputGroupText className="rounded-sm border p-2">
              Style:{' '}
              <span className="text-accent font-semibold">Soft Breeze</span>
            </InputGroupText>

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
                </Button>
              )}
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </form>
    </Bounded>
  );
};

export default ChatPage;
