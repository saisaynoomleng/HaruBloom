'use client';

import { Bounded } from '@/components/shared/Bounded';
import { UserProfileChangeEmail } from './_section/ChangeEmail';
import { useUserSessionContext } from '@/components/UserSessionContextProvider';

const UserProfilePage = () => {
  const { session } = useUserSessionContext();

  const { user } = session;

  return (
    <Bounded as={'main'} spacing="lg">
      <UserProfileChangeEmail oldEmail={session.user.email} />
    </Bounded>
  );
};

export default UserProfilePage;
