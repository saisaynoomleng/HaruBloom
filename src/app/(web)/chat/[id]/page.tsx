import type React from 'react';
import { loadValidatedChatMessages } from '@/ai/utils/chat-store';
import type { ChatUIMessage } from '@/ai/types';
import { Bounded } from '@/components/shared/Bounded';
import { isUUID } from '@/lib/helper';
import ChatWindow from '../_components/ChatWindow';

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
