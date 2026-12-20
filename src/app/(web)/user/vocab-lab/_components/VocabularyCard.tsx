import { cn } from 'cn';
import type React from 'react';
import { DeleteEntry } from '@/components/crud/DeleteEntry';
import { FeatureMarker } from '@/components/features/FeatureMarker';
import TagSelector from '@/components/features/TagSelector';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { EditVocabularyForm } from '../_forms/EditVocabularyForm';
import { useDeleteVocabulary } from '../_hooks/useDeleteVocabulary';
import { useEditVocabulary } from '../_hooks/useEditVocabulary';
import {
  useRemoveFeaturedVocabulary,
  useSetFeaturedVocabulary,
} from '../_hooks/useVocabularyFeaturedMutation';
import {
  useAddTagToVocabulary,
  useRemoveTagFromVocabulary,
} from '../_hooks/useVocabularyTagMutation';
import type { ChatDifficulty } from '@/lib/types';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

type VocabularyCardProps = {
  className?: string;
  name: string;
  phoneticInEnglish: string;
  phoneticInBurmese: string;
  contexts: string[];
  isFeatured?: boolean;
  difficulty: ChatDifficulty;
  addedBy?: 'haru' | 'user';
  id: string;
  tagId?: string | null;
};

export const VocabularyCard = ({
  className,
  name,
  phoneticInBurmese,
  phoneticInEnglish,
  contexts,
  isFeatured,
  addedBy,
  id,
  tagId,
}: VocabularyCardProps): React.JSX.Element => {
  const deleteAction = useDeleteVocabulary();
  const addTagAction = useAddTagToVocabulary();
  const removeTagAction = useRemoveTagFromVocabulary();
  const setFeaturedAction = useSetFeaturedVocabulary();
  const removeFeaturedAction = useRemoveFeaturedVocabulary();
  const editAction = useEditVocabulary();

  return (
    <Card
      className={cn(
        'dashboard-section flex flex-col justify-between',
        className,
      )}
    >
      <CardHeader>
        <CardTitle className="font-header flex items-center justify-between font-semibold lowercase">
          <p>{name}</p>
          <FeatureMarker
            isFav={Boolean(isFeatured)}
            addAction={async () => setFeaturedAction.mutateAsync(id)}
            removeAction={async () => removeFeaturedAction.mutateAsync(id)}
          />
        </CardTitle>
        <CardDescription className="flex items-center gap-x-2 font-semibold">
          <p>{phoneticInEnglish}</p>
          <p>{phoneticInBurmese}</p>
        </CardDescription>
      </CardHeader>

      <CardContent>
        <ul className="flower-list flex flex-col gap-y-2">
          {contexts.map((context) => (
            <li key={context} className="font-myanmar">
              {context}
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter className="flex flex-col gap-y-2">
        <div className="flex min-w-full justify-between gap-x-2">
          {/* <EditVocabularyForm
            action={async (data) =>
              await editAction.mutateAsync({ id, ...data })
            }
            vocabulary={{
              name,
              phoneticInBurmese,
              phoneticInEnglish,

              isFeatured,
            examples,
            }}
          /> */}

          <Button asChild variant={'success'}>
            <Link href={`/user/vocab-lab/${id}`}>Detail</Link>
          </Button>

          <div className="flex gap-x-2">
            <TagSelector
              tagId={tagId}
              addAction={async (tagId) =>
                addTagAction.mutateAsync({
                  tagId,
                  id,
                })
              }
              removeAction={async () => removeTagAction.mutateAsync(id)}
            />

            <DeleteEntry action={async () => deleteAction.mutateAsync(id)} />
          </div>
        </div>

        <p className="self-end">
          <span className="text-fs-300">added by </span>
          <span className="text-accent">
            {addedBy === 'haru' ? 'Haru' : 'You'}
          </span>
        </p>
      </CardFooter>
    </Card>
  );
};
