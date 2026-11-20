import { SidebarProvider } from '@/components/ui/sidebar';
import { UserSidebar } from '@/components/user/UserSidebar';
import { UserSessionContextProvider } from '@/components/UserSessionContextProvider';

const UserLayout = ({ children }: Readonly<{ children: React.ReactNode }>) => {
  return (
    <UserSessionContextProvider>
      <SidebarProvider>
        <UserSidebar />
        <main>{children}</main>
      </SidebarProvider>
    </UserSessionContextProvider>
  );
};

export default UserLayout;
