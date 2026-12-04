import { redirect } from 'next/navigation';
import { connection } from 'next/server';

const ChatPage = async () => {
  await connection();
  redirect(`/chat/${crypto.randomUUID()}`);
};

export default ChatPage;
