'use client';

import { Button } from '@/components/ui/button';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar';

export const ChatSidebar = () => {
  const { isMobile, setOpenMobile } = useSidebar();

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
        <SidebarGroup></SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <Button>New Chat</Button>
      </SidebarFooter>
    </Sidebar>
  );
};
