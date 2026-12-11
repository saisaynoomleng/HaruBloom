import { redirect } from 'next/navigation';
import { connection } from 'next/server';

const ChatPage = async () => {
  await connection();
  return redirect(
    `/chat/${crypto.randomUUID()}?mode=free_conversation&style=gentle`,
  );
};

export default ChatPage;
