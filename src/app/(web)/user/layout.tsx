import { QueryProvider } from '@/components/QueryProvider';
import { Bounded } from '@/components/shared/Bounded';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { UserSidebar } from '@/components/user/UserSidebar';
import { UserSessionContextProvider } from '@/components/UserSessionContextProvider';

const UserLayout = ({ children }: Readonly<{ children: React.ReactNode }>) => {
  return (
    <QueryProvider>
      <UserSessionContextProvider>
        <div className="mx-auto max-w-7xl">
          <SidebarProvider>
            <UserSidebar />
            <main className="w-full">
              <SidebarTrigger className="md:hidden" />
              {children}
            </main>
          </SidebarProvider>
        </div>
      </UserSessionContextProvider>
    </QueryProvider>
  );
};

export default UserLayout;
