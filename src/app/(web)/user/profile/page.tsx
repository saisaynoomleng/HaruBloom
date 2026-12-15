'use client';

import { AccountLinkingForm } from '@/components/forms/user/profile/AccountLinkingForm';
import { Bounded } from '@/components/shared/Bounded';
import { useUserSessionContext } from '@/components/UserSessionContextProvider';
import { UserProfileChangeEmail } from './_section/ChangeEmail';
import { UserProfileChangePassword } from './_section/ChangePassword';
import { UserProfileDeleteUser } from './_section/DeleteUser';

const UserProfilePage = () => {
  const { session } = useUserSessionContext();

  const { user } = session;

  return (
    <Bounded as={'main'} spacing="lg">
      <UserProfileChangeEmail oldEmail={session.user.email} />
      <UserProfileChangePassword />
      <AccountLinkingForm />
      <UserProfileDeleteUser />
    </Bounded>
  );
};

export default UserProfilePage;
