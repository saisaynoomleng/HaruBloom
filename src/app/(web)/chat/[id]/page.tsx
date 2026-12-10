import { Bounded } from '@/components/shared/Bounded';
import React from 'react';
import ChatWindow from '../_artifacts/ChatWindow';
import { isUUID } from '@/lib/helper';
import { loadValidatedChatMessages } from '@/lib/ai/chat-store';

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
      <ChatWindow id={id} initialMessages={initialMessages} />
    </Bounded>
  );
};

export default ChatPage;
