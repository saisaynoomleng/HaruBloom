import { Bounded } from '@/components/shared/Bounded';
import React from 'react';
import ChatWindow from '../_components/ChatWindow';
import { isUUID } from '@/lib/helper';
import { loadValidatedChatMessages } from '@/lib/ai/chat-store';
import type { ChatUIMessage } from '@/lib/ai/types';

const ChatPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<React.JSX.Element | null> => {
  const { id } = await params;

  if (!isUUID(id)) return null;
  const initialMessages = await loadValidatedChatMessages({ chatId: id });

  return (
    <Bounded
      as={'main'}
      size="md"
      isCentered
      className="h-[calc(100vh-9rem)] md:h-[calc(100vh-8rem)]"
    >
      <ChatWindow
        id={id}
        initialMessages={initialMessages as ChatUIMessage[]}
      />
    </Bounded>
  );
};

export default ChatPage;
