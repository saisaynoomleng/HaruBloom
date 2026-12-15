import { redirect } from 'next/navigation';
import { connection } from 'next/server';
import type { ChatMode, ChatStyle } from '@/lib/types';

const ChatPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ mode?: ChatMode; style?: ChatStyle }>;
}) => {
  const { mode = 'free_conversation', style = 'gentle' } = await searchParams;

  await connection();
  return redirect(`/chat/${crypto.randomUUID()}?mode=${mode}&style=${style}`);
};

export default ChatPage;
