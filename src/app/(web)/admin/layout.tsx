import { UserSessionContextProvider } from '@/components/UserSessionContextProvider';
import React from 'react';

const AdminLayout = ({ children }: LayoutProps<'/admin'>) => {
  return (
    <UserSessionContextProvider>
      <main>{children}</main>
    </UserSessionContextProvider>
  );
};

export default AdminLayout;
