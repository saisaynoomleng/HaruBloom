'use client';

import { DeleteDocumentButton } from '@/components/crud/DeleteDocumentButton';
import { AddToFeaturedDocumentButton } from '@/components/crud/AddToFeaturedDocumentButton';
import { Button } from '@/components/ui/button';
import {
  useAddTagToFlashcard,
  useDeleteFlashcard,
  useRemoveFeaturedFlashcard,
  useRemoveTagFromFlashcard,
  useSetFeaturedFlashcard,
} from '@/hooks/user/flashcard.hook';
import { formatDateUS, toTitleCase } from '@/lib/formatter';
import type { ChatDifficulty } from '@/lib/types';
import { clsx, twMerge } from 'cn';
import Link from 'next/link';
import type React from 'react';
import { useState } from 'react';
import TagSelector from '@/components/features/TagSelector';

type FlashcardCardProps = {
  className?: string;
  id: string;
  question: string;
  answer: string;
  createdAt: Date;
  isFeatured: boolean;
  difficulty: ChatDifficulty;
  tagId?: string | null;
};

export const FlashcardCard = ({
  className,
  question,
  answer,
  createdAt,
  isFeatured,
  id,
  difficulty,
  tagId,
}: FlashcardCardProps): React.JSX.Element => {
  const [reveal, setReveal] = useState<boolean>(false);

  const deleteAction = useDeleteFlashcard();
  const setFeaturedAction = useSetFeaturedFlashcard();
  const removeFeaturedAction = useRemoveFeaturedFlashcard();
  const addTagAction = useAddTagToFlashcard();
  const removeTagAction = useRemoveTagFromFlashcard();

  return (
    <div
      className={twMerge(
        clsx(
          'flex h-75 flex-col justify-between gap-y-2 rounded border p-2',
          isFeatured ? 'accent-shadow' : 'primary-shadow',
          className,
        ),
      )}
    >
      <div className="flex items-center justify-between">
        <p>
          Created On:{' '}
          <span className="text-accent">{formatDateUS(createdAt)}</span>
        </p>

        <p>
          Difficulty:{' '}
          <span className="text-accent">{toTitleCase(difficulty)}</span>
        </p>
      </div>

      <div className="mx-auto max-w-[80%] space-y-2 text-center">
        {reveal ? (
          <p className="line-clamp-6 overflow-hidden">{answer}</p>
        ) : (
          <p className="md:text-fs-500 text-center">{question}</p>
        )}

        {reveal ? (
          <Button
            className="w-40 shadow-none!"
            onClick={() => setReveal(false)}
          >
            Hide
          </Button>
        ) : (
          <Button className="w-40 shadow-none!" onClick={() => setReveal(true)}>
            Reveal
          </Button>
        )}
      </div>

      <div className="flex items-center justify-between gap-x-4">
        <Button className="shadow-none!" variant={'success'} asChild>
          <Link href={`/user/flashcards/${id}`}>Detail</Link>
        </Button>

        <div className="flex items-center gap-x-2">
          <TagSelector
            tagId={tagId}
            addAction={async (tagId) =>
              addTagAction.mutateAsync({
                tagId: tagId,
                flashcardId: id,
              })
            }
            removeAction={async () =>
              removeTagAction.mutateAsync({ flashcardId: id })
            }
          />

          <AddToFeaturedDocumentButton
            isFav={isFeatured}
            addAction={async () => setFeaturedAction.mutateAsync(id)}
            removeAction={async () => removeFeaturedAction.mutateAsync(id)}
          />

          <DeleteDocumentButton
            action={async () => deleteAction.mutateAsync(id)}
          />
        </div>
      </div>
    </div>
  );
};
