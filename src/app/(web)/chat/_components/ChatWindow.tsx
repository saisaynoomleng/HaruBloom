'use client';

import { useChat } from '@ai-sdk/react';
import { useQueryClient } from '@tanstack/react-query';
import { DefaultChatTransport } from 'ai';
import { cn } from 'cn';
import { useSearchParams } from 'next/navigation';
import type React from 'react';
import { useState } from 'react';
import { BsArrowClockwise } from 'react-icons/bs';
import { IoStop } from 'react-icons/io5';
import { Streamdown } from 'streamdown';
import { Clock, type ClockProps } from '@/ai/components/Clock';
import { DisplayGeneratedVocabulary } from '@/ai/components/Vocabulary/DisplayGeneratedVocabulary';
import { DisplaySuggestedVocabulary } from '@/ai/components/Vocabulary/DisplaySuggestedVocabulary';
import { DisplayVocabularyComparison } from '@/ai/components/Vocabulary/DisplayVocabularyComparison';
import type {
  CompareVocabularyOutputResult,
  GenerateVocabularyResult,
  SuggestVocabularyOutputResult,
} from '@/ai/schemas/vocabulary.schema';
import type { ChatUIMessage } from '@/ai/types';
import { Loading } from '@/components/shared/Loading';
import { StreamdownComponents } from '@/components/shared/StreamdownComponents';
import { StreamdownExternalLinkDialog } from '@/components/shared/StreamdownExternalLinkDialog';
import { Button } from '@/components/ui/button';
import {
  Message,
  MessageContent,
  MessageFooter,
} from '@/components/ui/message';
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from '@/components/ui/message-scroller';
import { CreateFlashCardButton } from '@/components/user/CreateFlashcardButton';
import { queryKeys } from '@/lib/queryKeys';
import type { ChatMode } from '@/lib/types';
import ChatForm from './ChatForm';
import EmptyChat from './EmptyChat';
import { ToolActivity } from './ToolActivity';
import UserBubble from './UserBubble';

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
          return { body: { id, message: messages.at(-1), mode, style } };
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
        className={cn(
          'relative flex h-full min-h-0 flex-col gap-y-2',
          className,
        )}
      >
        {messages.length === 0 ? (
          <EmptyChat />
        ) : (
          <MessageScroller className="min-h-0 flex-1">
            <MessageScrollerViewport className="h-full overflow-y-auto overscroll-contain pb-4">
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
                            const toolCalled = message.parts.some((part) =>
                              part.type.startsWith('tool-'),
                            );

                            switch (part.type) {
                              case 'text':
                                if (toolCalled) return null;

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

                              case 'tool-getDateTime':
                                if (
                                  part.state === 'output-available' &&
                                  part.output
                                ) {
                                  return (
                                    <Clock
                                      key={part.toolCallId}
                                      dateTimeData={part.output as ClockProps}
                                    />
                                  );
                                }
                                return null;

                              case 'tool-generateVocabulary':
                                if (
                                  part.state === 'output-available' &&
                                  part.output
                                ) {
                                  return (
                                    <DisplayGeneratedVocabulary
                                      key={part.toolCallId}
                                      {...(part.output as GenerateVocabularyResult)}
                                    />
                                  );
                                }

                                return null;

                              case 'tool-suggestVocabulary':
                                if (
                                  part.state === 'output-available' &&
                                  part.output
                                ) {
                                  return (
                                    <DisplaySuggestedVocabulary
                                      key={part.toolCallId}
                                      {...(part.output as SuggestVocabularyOutputResult)}
                                    />
                                  );
                                }
                                return null;

                              case 'tool-compareVocabulary':
                                if (
                                  part.state === 'output-available' &&
                                  part.output
                                ) {
                                  return (
                                    <DisplayVocabularyComparison
                                      key={part.toolCallId}
                                      {...(part.output as CompareVocabularyOutputResult)}
                                    />
                                  );
                                }

                                return null;

                              default:
                                return null;
                            }
                          })}

                          <MessageFooter className="flex items-center gap-x-1">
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
                              className={cn(haruThinking && 'hidden')}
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
