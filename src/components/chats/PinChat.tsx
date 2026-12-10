'use client';

import { Button } from '../ui/button';
import { VscPinned } from 'react-icons/vsc';
import { clsx, twMerge } from 'cn';
import { usePinChat } from '@/hooks/user/chats.hook';

type PinChatProps = {
  chatId: string;
  className?: string;
  withText?: boolean;
};

export const PinChat = ({
  className,
  chatId,
  withText = false,
}: PinChatProps) => {
  const pinAction = usePinChat();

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
        <VscPinned aria-hidden />
      </span>
      <span className={clsx(withText ? '' : 'sr-only')}>
        {withText ? 'Pin Chat' : 'Pin this chat'}
      </span>
    </button>
  );
};
