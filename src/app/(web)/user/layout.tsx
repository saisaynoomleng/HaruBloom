import { QueryProvider } from '@/components/QueryProvider';
import { UserSessionContextProvider } from '@/components/UserSessionContextProvider';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { TooltipProvider } from '@/components/ui/tooltip';
import { UserSidebar } from '@/components/user/UserSidebar';

const UserLayout = ({ children }: Readonly<{ children: React.ReactNode }>) => {
  return (
    <QueryProvider>
      <TooltipProvider>
        <UserSessionContextProvider>
          <div className="md:mx-auto md:max-w-7xl">
            <SidebarProvider>
              <UserSidebar />
              <main className="w-full">
                <SidebarTrigger className="md:hidden" />
                {children}
              </main>
            </SidebarProvider>
          </div>
        </UserSessionContextProvider>
      </TooltipProvider>
    </QueryProvider>
  );
};

export default UserLayout;
