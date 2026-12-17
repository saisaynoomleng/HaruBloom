'use client';

import Image from 'next/image';
import Link from 'next/link';
import { authClient } from '@/lib/auth-client';

export const UserProfileButton = () => {
  const { data: session } = authClient.useSession();

  if (!session) return null;

  const { user } = session;

  const userImageUrl = user.image
    ? user.image
    : `https://placehold.co/100?text=${user?.username?.charAt(0).toUpperCase()}`;

  const isPlacehold = userImageUrl.includes('placehold.co');

  return (
    <Link href="/user">
      <Image
        src={userImageUrl}
        alt="user profile image"
        width={50}
        height={50}
        loading="lazy"
        unoptimized={isPlacehold}
        className="aspect-square min-w-full rounded-full border-2"
      />
    </Link>
  );
};
