'use client';

import { Button } from '@/components/ui/button';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar';
import { Spinner } from '@/components/ui/spinner';
import { useGetAllChats } from '@/hooks/user/chats.hook';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export const ChatSidebar = () => {
  const { isMobile, setOpenMobile } = useSidebar();
  const { data, isPending, isError, refetch } = useGetAllChats();
  const params = useParams<{ id: string }>();
  const { id } = params;

  return (
    <Sidebar
      variant="floating"
      collapsible={isMobile ? 'offcanvas' : 'none'}
      className="accent-shadow h-[calc(100vh-9rem)] rounded-lg border-2 md:mr-6"
    >
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <p className="border-b pb-2 text-center">Your Chats</p>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        {isPending ? (
          <SidebarGroup>
            <SidebarGroupLabel>Loading...</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <Spinner />
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        ) : isError ? (
          <SidebarGroup>
            <SidebarGroupLabel>Couldn't load chats</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuButton onClick={() => refetch()}>
                Try again
              </SidebarMenuButton>
            </SidebarMenu>
          </SidebarGroup>
        ) : null}

        {data?.length === 0 ? (
          <SidebarGroup>
            <SidebarGroupLabel>No Chats yet.</SidebarGroupLabel>
          </SidebarGroup>
        ) : (
          // add pinned chat later
          <SidebarGroup>
            <SidebarMenu>
              {data?.map((link) => (
                <SidebarMenuButton
                  key={link.id}
                  asChild
                  isActive={link.title !== '' && id === link.id}
                >
                  <Link
                    href={`/chat/${link.id}`}
                    onClick={() => setOpenMobile(false)}
                  >
                    {link.title}
                  </Link>
                </SidebarMenuButton>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        )}
      </SidebarContent>

      <SidebarFooter>
        <Button asChild>
          <Link href={'/chat'} prefetch={false}>
            New Chat
          </Link>
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
};
