import { Bounded } from '@/components/shared/Bounded';
import React from 'react';

import { ChatWindow } from '../_artifacts/ChatWindow';
import { getAllChats } from '@/actions/user/chat.action';

const ChatPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<React.JSX.Element> => {
  const { id } = await params;
  const data = (await getAllChats()).data;

  return (
    <Bounded
      as={'main'}
      spacing="lg"
      isCentered
      size="md"
      className="h-[calc(100vh-6rem)] md:h-[calc(100vh-8rem)]"
    >
      <ChatWindow />
    </Bounded>
  );
};

export default ChatPage;
