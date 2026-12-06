import { Bounded } from '@/components/shared/Bounded';
import React from 'react';

import { ChatWindow } from '../_artifacts/ChatWindow';
import { getAllChats } from '@/actions/user/chat.action';
import { isUUID } from '@/lib/helper';
import { notFound, redirect } from 'next/navigation';
import { getUserAuth } from '@/actions/auth.action';
import { getChatMessagesForUser } from '@/lib/store/chat.store';

const ChatPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<React.JSX.Element> => {
  const { id } = await params;
  if (!isUUID(id)) notFound();

  const authData = await getUserAuth();

  if (!authData) redirect('/sign-in');

  const initialMessages = await getChatMessagesForUser({
    userId: authData.user.id,
    chatId: id,
  });

  if (initialMessages === null) notFound();

  return (
    <Bounded
      as={'main'}
      spacing="lg"
      isCentered
      size="md"
      className="h-[calc(100vh-6rem)] md:h-[calc(100vh-8rem)]"
    >
      <ChatWindow id={id} initialMessages={initialMessages} />
    </Bounded>
  );
};

export default ChatPage;
