'use client';

import {
  updateUserImage,
  updateUserInfo,
} from '@/actions/user/update-info.action';
import { AccountLinkingForm } from '@/components/forms/user/profile/AccountLinkingForm';
import { Bounded } from '@/components/shared/Bounded';
import { useUserSessionContext } from '@/components/UserSessionContextProvider';
import { ProfileImageForm } from './_components/ProfileImageForm';
import { UserInfoForm } from './_components/UserInfoForm';
import { UserProfileChangeEmail } from './_section/ChangeEmail';
import { UserProfileChangePassword } from './_section/ChangePassword';
import { UserProfileDeleteUser } from './_section/DeleteUser';

const UserProfilePage = () => {
  const { session } = useUserSessionContext();

  const { user } = session;

  return (
    <Bounded as={'main'} spacing="lg">
      <ProfileImageForm
        imageUrl={user.image ?? ''}
        action={async (data) => await updateUserImage(data)}
      />

      <UserInfoForm
        userInfo={{
          username: user.username ?? '',
          name: user.name,
        }}
        action={async (data) => await updateUserInfo(data)}
      />

      <UserProfileChangeEmail oldEmail={session.user.email} />
      <UserProfileChangePassword />
      <AccountLinkingForm />
      <UserProfileDeleteUser />
    </Bounded>
  );
};

export default UserProfilePage;
