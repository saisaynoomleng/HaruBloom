import { connection } from 'next/server';
import type { ChatMode } from '@/lib/types';
import { redirect, RedirectType } from 'next/navigation';

const ChatPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ mode?: ChatMode }>;
}) => {
  const { mode = 'free_conversation' } = await searchParams;

  await connection();
  return redirect(
    `/chat/${crypto.randomUUID()}?mode=${mode}`,
    RedirectType.push,
  );
};

export default ChatPage;
