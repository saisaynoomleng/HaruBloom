'use client';

import Link from 'next/link';
import { Button } from '../ui/button';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '../ui/sidebar';
import { useGetAllChats } from '@/hooks/user/chats.hook';
import { ChatHistorySkeleton } from '../shared/Skeletons';
import { usePathname } from 'next/navigation';
import { PinChat } from './PinChat';
import { UnPinChat } from './UnPinChat';

export const ChatSidebar = () => {
  const pathname = usePathname();
  const id = pathname.split('/').filter(Boolean).at(-1);

  const { setOpenMobile, isMobile } = useSidebar();

  const { data: chats, isPending, isError, refetch } = useGetAllChats();

  const pinned =
    chats && chats.length > 0 && chats.filter((chat) => chat.isPinned);
  const unpinned =
    chats && chats.length > 0 && chats.filter((chat) => !chat.isPinned);

  return (
    <Sidebar
      variant="floating"
      collapsible={isMobile ? 'offcanvas' : 'none'}
      className="accent-shadow rounded-lg border-2 md:mr-6 md:min-h-[calc(100vh-9rem)]"
    >
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem className="text-center">Your Chats</SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        {isPending ? (
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                <ChatHistorySkeleton />
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ) : isError ? (
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>Error Getting Chats</SidebarMenuItem>
                <SidebarMenuAction onClick={() => refetch()}>
                  Retry
                </SidebarMenuAction>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ) : chats.length === 0 ? (
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  There are not chats yet, start chatting with Haru.
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ) : (
          <>
            <SidebarGroup>
              <SidebarGroupLabel>Pinned Chats</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {pinned &&
                    pinned.map((chat) => (
                      <SidebarMenuItem key={chat.id}>
                        <SidebarMenuButton
                          asChild
                          onClick={() => setOpenMobile(false)}
                          isActive={id === chat.id}
                        >
                          <Link href={`/chat/${chat.id}`}>{chat.title}</Link>
                        </SidebarMenuButton>
                        <SidebarMenuAction asChild showOnHover>
                          <UnPinChat chatId={chat.id} />
                        </SidebarMenuAction>
                      </SidebarMenuItem>
                    ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel>All Chats</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {unpinned &&
                    unpinned.map((chat) => (
                      <SidebarMenuItem key={chat.id}>
                        <SidebarMenuButton
                          asChild
                          onClick={() => setOpenMobile(false)}
                          isActive={id === chat.id}
                        >
                          <Link href={`/chat/${chat.id}`}>{chat.title}</Link>
                        </SidebarMenuButton>
                        <SidebarMenuAction asChild showOnHover>
                          <PinChat chatId={chat.id} />
                        </SidebarMenuAction>
                      </SidebarMenuItem>
                    ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </>
        )}
      </SidebarContent>

      <SidebarFooter>
        <Button asChild>
          <Link href={`/chat`}>New Chat</Link>
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
};
