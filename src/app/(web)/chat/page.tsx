'use client';

import {
  Conversation,
  ConversationContent,
  ConversationEmptyState,
} from '@/components/ai-elements/conversation';
import {
  Message,
  MessageContent,
  MessageResponse,
} from '@/components/ai-elements/message';
import {
  PromptInput,
  PromptInputSubmit,
  PromptInputTextarea,
} from '@/components/ai-elements/prompt-input';
import { Bounded } from '@/components/shared/Bounded';
import { Loading } from '@/components/shared/Loading';
import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import { randomUUID } from 'crypto';
import { useState } from 'react';

const ChatPage = () => {
  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({
      api: '/api/chat',
    }),
  });
  const [input, setInput] = useState<string>('');
  const isLoading = status === 'streaming' || status === 'submitted';

  return (
    <Bounded
      as={'main'}
      size="md"
      spacing="lg"
      isCentered
      className="min-h-dvh"
    >
      <Conversation className="font-header">
        <ConversationContent>
          {messages.length === 0 ? (
            <ConversationEmptyState
              title="Start a conversation with Haru"
              description="Want to learn about grammar or be in a real life chat conversation?"
            />
          ) : (
            messages.map((message) => (
              <Message key={message.id} from={message.role}>
                <MessageContent>
                  {message.role === 'assistant'
                    ? message.parts.map((part, i) => (
                        <MessageResponse key={`${message.id}-${i}`}>
                          {part.type === 'text' ? part.text : ''}
                        </MessageResponse>
                      ))
                    : message.parts.map(
                        (part) => part.type === 'text' && part.text,
                      )}
                </MessageContent>
              </Message>
            ))
          )}

          {isLoading && <Loading fill="#ff7664" />}
        </ConversationContent>
      </Conversation>

      <PromptInput
        onSubmit={(message, event) => {
          event.preventDefault();

          if (message.text) {
            sendMessage({ text: message.text });
            setInput('');
          }
        }}
        className="font-header"
      >
        <PromptInputTextarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          disabled={isLoading}
        />
        <PromptInputSubmit disabled={isLoading} className="mr-2" />
      </PromptInput>
    </Bounded>
  );
};

export default ChatPage;
