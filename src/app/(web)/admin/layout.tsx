import React from 'react';
import { UserSessionContextProvider } from '@/components/UserSessionContextProvider';

const AdminLayout = ({ children }: LayoutProps<'/admin'>) => {
  return (
    <UserSessionContextProvider>
      <main>{children}</main>
    </UserSessionContextProvider>
  );
};

export default AdminLayout;
