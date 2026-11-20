import { UserSessionContextProvider } from '@/components/UserSessionContextProvider';

const UserLayout = ({ children }: Readonly<{ children: React.ReactNode }>) => {
  return (
    <UserSessionContextProvider>
      <main>{children}</main>
    </UserSessionContextProvider>
  );
};

export default UserLayout;
