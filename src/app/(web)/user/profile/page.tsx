'use client';

import { Bounded } from '@/components/shared/Bounded';
import { UserProfileChangeEmail } from './_section/ChangeEmail';
import { useUserSessionContext } from '@/components/UserSessionContextProvider';
import { UserProfileChangePassword } from './_section/ChangePassword';
import { UserProfileDeleteUser } from './_section/DeleteUser';

const UserProfilePage = () => {
  const { session } = useUserSessionContext();

  const { user } = session;

  return (
    <Bounded as={'main'} spacing="lg">
      <UserProfileChangeEmail oldEmail={session.user.email} />
      <UserProfileChangePassword />
      <UserProfileDeleteUser />
    </Bounded>
  );
};

export default UserProfilePage;
