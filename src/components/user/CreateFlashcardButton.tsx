'use client';

import type { FlashcardInputType } from '@/actions/sub-agents/flashcard.action';
import type React from 'react';
import { Button } from '../ui/button';
import { useCreateFlashcard } from '@/hooks/user/flashcard.hook';
import { clsx, twMerge } from 'cn';
import { Loading } from '../shared/Loading';

type CreateFlashCardButtonProps = FlashcardInputType & { className?: string };

export const CreateFlashCardButton = ({
  chatId,
  userMessageId,
  assistantMessageId,
  mode: type,
  className,
}: CreateFlashCardButtonProps): React.JSX.Element => {
  const { mutateAsync, isPending } = useCreateFlashcard();

  const handleCreate = async () => {
    return await mutateAsync({
      chatId,
      userMessageId,
      assistantMessageId,
      mode: type,
    });
  };

  return (
    <Button
      variant={'success'}
      className={twMerge(clsx('', className))}
      onClick={handleCreate}
      disabled={isPending}
    >
      {isPending ? <Loading /> : 'Create Flashcard'}
    </Button>
  );
};
