'use client';

import { clsx, twMerge } from 'cn';
import { useUnPinChat } from '@/hooks/user/chats.hook';
import { TbPinnedOff } from 'react-icons/tb';

type UnPinChatProps = {
  chatId: string;
  className?: string;
  withText?: boolean;
};

export const UnPinChat = ({
  className,
  chatId,
  withText = false,
}: UnPinChatProps) => {
  const pinAction = useUnPinChat();

  return (
    <button
      className={twMerge(
        clsx(
          withText &&
            'bg-brand-success hover:bg-brand-success/80 flex cursor-pointer items-center gap-x-1 rounded-lg border-2 px-2',
          className,
        ),
      )}
      onClick={async (e) => {
        e.stopPropagation();
        pinAction.mutateAsync(chatId);
      }}
    >
      <span>
        <TbPinnedOff aria-hidden />
      </span>
      <span className={clsx(withText ? '' : 'sr-only')}>
        {withText ? 'Un-Pin Chat' : 'un-Pin this chat'}
      </span>
    </button>
  );
};
