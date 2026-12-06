import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { ChatSidebar } from './_artifacts/ChatSidebar';
import { QueryProvider } from '@/components/QueryProvider';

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
