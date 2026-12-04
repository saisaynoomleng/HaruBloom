import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { ChatSidebar } from './_artifacts/ChatSidebar';

const ChatLayout = ({ children }: LayoutProps<'/chat'>) => {
  return (
    <div className="md:mx-auto md:max-w-7xl">
      <SidebarProvider>
        <ChatSidebar />

        <main className="w-full">
          <SidebarTrigger className="md:hidden" />
          {children}
        </main>
      </SidebarProvider>
    </div>
  );
};

export default ChatLayout;
