import { createChat } from '@/actions/user/chat.action';
import { redirect } from 'next/navigation';

const ChatPage = async () => {
  const id = await createChat();
  redirect(`/chat/${id}`);
};

export default ChatPage;
