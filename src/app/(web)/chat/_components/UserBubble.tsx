import type { UIMessage } from 'ai';
import Image from 'next/image';
import type React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Bubble, BubbleContent } from '@/components/ui/bubble';
import {
  Message,
  MessageAvatar,
  MessageContent,
} from '@/components/ui/message';
import { MessageScrollerItem } from '@/components/ui/message-scroller';
import { authClient } from '@/lib/auth-client';

type UserBubbleProps = {
  id: string;
  parts: UIMessage['parts'];
};

const UserBubble = ({
  id,
  parts,
}: UserBubbleProps): React.JSX.Element | null => {
  const { data: session } = authClient.useSession();

  if (!session) return null;

  const userImageUrl = session.user.image
    ? session.user.image
    : `https://placehold.co/100?text=${session.user?.username?.charAt(0).toUpperCase()}`;

  const isPlacehold = userImageUrl.includes('placehold.co');

  return (
    <MessageScrollerItem messageId={id}>
      <Message align="end">
        <MessageAvatar>
          <Avatar>
            <AvatarImage asChild>
              <Image
                src={userImageUrl}
                alt="user profile image"
                width={50}
                height={50}
                loading="lazy"
                unoptimized={isPlacehold}
                className="rounded-full border-2"
              />
            </AvatarImage>

            <AvatarFallback className="bg-primary font-semibold">
              {session.user?.username?.charAt(0).toUpperCase() ??
                session.user.name.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
        </MessageAvatar>

        <MessageContent>
          <Bubble align="end" variant={'default'} className="rounded-lg">
            {parts.map(
              (part) =>
                part.type === 'text' && (
                  <BubbleContent key={part.text}>{part.text}</BubbleContent>
                ),
            )}
          </Bubble>
        </MessageContent>
      </Message>
    </MessageScrollerItem>
  );
};

export default UserBubble;
