import { ChatSidebar } from '@/components/chats/ChatSidebar';
import { QueryProvider } from '@/components/QueryProvider';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';

const ChatLayout = ({ children }: LayoutProps<'/chat'>) => {
  return (
    <QueryProvider>
      <div className="md:mx-auto md:max-w-7xl">
        <SidebarProvider>
          <ChatSidebar />

          <main className="w-full">
            <SidebarTrigger className="md:hidden" />
            {children}
          </main>
        </SidebarProvider>
      </div>
    </QueryProvider>
  );
};

export default ChatLayout;
