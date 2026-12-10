'use client';

import { PinChat } from '@/components/chats/PinChat';
import { UnPinChat } from '@/components/chats/UnPinChat';
import { Bounded } from '@/components/shared/Bounded';
import { FilterByFilter } from '@/components/shared/FilterByFilter';
import { OrderByFilter } from '@/components/shared/OrderByFilter';
import { ChatHistorySkeleton } from '@/components/shared/Skeletons';
import { Button } from '@/components/ui/button';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { UserDashboardHero } from '@/components/user/UserDashboardHero';
import {
  useDeleteChat,
  useGetAllChatsForPage,
  usePinChat,
} from '@/hooks/user/chats.hook';
import { formatDateUS, replaceUnderscore, toTitleCase } from '@/lib/formatter';
import type { FilterByFilterList, OrderByFilterList } from '@/lib/types';
import { clsx } from 'cn';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import React from 'react';
import { FaTrashAlt } from 'react-icons/fa';

const ChatHistoriesPage = (): React.JSX.Element => {
  const searchParams = useSearchParams();

  const filterBy = searchParams.get('filterBy') ?? 'all';
  const orderBy = searchParams.get('orderBy') ?? 'desc';

  const {
    data: chats,
    isPending,
    isError,
    refetch,
  } = useGetAllChatsForPage({
    filterBy: filterBy as 'all' | 'pinned',
    orderBy: orderBy as 'asc' | 'desc',
  });

  const deleteAction = useDeleteChat();

  const filterList: FilterByFilterList[] = [
    { title: 'Pinned', searchParams: 'pinned' },
    { title: 'All Chats', searchParams: 'all' },
  ];

  const orderList: OrderByFilterList[] = [
    { title: 'Lastest', searchParams: 'desc' },
    { title: 'Oldest', searchParams: 'asc' },
  ];

  return (
    <Bounded as="main" size="md" isCentered spacing="sm">
      <UserDashboardHero
        title="Chat Histories"
        eyebrow="Every conversation has a place."
        body1="Your conversations hold ideas, questions, and discoveries worth coming back to. Chat histories keeps them organized so you can find and revisit them whenever you need."
        body2="Browse your past conversations, pick up where you left off, and return to the moments that helped you learn, think, or make progress."
      />

      <div className="flex items-center justify-between gap-x-2">
        <FilterByFilter filterList={filterList} />
        <OrderByFilter orderList={orderList} />
      </div>

      <ScrollArea className="dashboard-section h-[56vh] p-4">
        {isPending ? (
          <ChatHistorySkeleton />
        ) : isError ? (
          <div className="space-y-4">
            <p>Error loading chat history.</p>
            <Button onClick={() => refetch()}>Try again</Button>
          </div>
        ) : chats.length === 0 ? (
          <div className="flex min-h-full flex-col items-center justify-center space-y-4 gap-y-4">
            <p>There is no chat in the history yet, start a new Chat</p>
            <Button asChild>
              <Link href={`/chat`}>Start a new chat!</Link>
            </Button>
          </div>
        ) : (
          <ul className="mr-4 flex flex-col gap-y-4 py-2">
            {chats.map((chat) => (
              <li
                key={chat.id}
                className={clsx(
                  'grid grid-cols-4 items-center rounded-sm border px-2 py-1',
                  chat.isPinned ? 'success-shadow' : 'accent-shadow',
                )}
              >
                <p>{chat.title}</p>
                <p>{formatDateUS(chat.createdAt)}</p>
                <p>
                  Mode:{' '}
                  <span className="text-accent">
                    {toTitleCase(replaceUnderscore(chat.mode))}
                  </span>
                </p>

                <div className="flex gap-x-2 place-self-end">
                  {chat.isPinned ? (
                    <UnPinChat withText chatId={chat.id} />
                  ) : (
                    <PinChat withText chatId={chat.id} />
                  )}

                  <Button asChild className="shadow-none!">
                    <Link href={`/chat/${chat.id}`}>Continue</Link>
                  </Button>

                  <Button
                    variant={'destructive'}
                    onClick={async () => deleteAction.mutateAsync(chat.id)}
                  >
                    <FaTrashAlt aria-hidden />
                    <span className="sr-only">Delete this chat</span>
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}

        <ScrollBar />
      </ScrollArea>
    </Bounded>
  );
};

export default ChatHistoriesPage;
