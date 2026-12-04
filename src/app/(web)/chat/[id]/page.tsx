import { Bounded } from '@/components/shared/Bounded';
import React from 'react';

import { ChatHistory } from '../_artifacts/ChatHistory';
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
      className="grid h-[calc(100vh-6rem)] gap-y-6 md:h-[calc(100vh-8rem)] md:grid-cols-[12vw_1fr] md:gap-x-4"
    >
      <ChatHistory />
      <ChatWindow id={id} initialMessages={data} />
    </Bounded>
  );
};

export default ChatPage;
