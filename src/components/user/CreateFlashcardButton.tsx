'use client';

import { clsx, twMerge } from 'cn';
import type React from 'react';
import type { FlashcardInputType } from '@/ai/agents/flashcard.agent';
import { useCreateFlashcard } from '@/hooks/user/flashcard.hook';
import { Loading } from '../shared/Loading';
import { Button } from '../ui/button';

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
      size={'sm'}
      variant={'outline'}
      className={twMerge(clsx('', className))}
      onClick={handleCreate}
      disabled={isPending}
    >
      {isPending ? <Loading /> : 'Create Flashcard'}
    </Button>
  );
};
