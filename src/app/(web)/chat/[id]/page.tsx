import { Bounded } from '@/components/shared/Bounded';
import React from 'react';
import ChatWindow from '../_artifacts/ChatWindow';

const ChatPage = (): React.JSX.Element => {
  return (
    <Bounded
      as={'main'}
      size="md"
      isCentered
      className="h-[calc(100vh-6rem)] md:h-[calc(100vh-8rem)]"
    >
      <ChatWindow />
    </Bounded>
  );
};

export default ChatPage;
