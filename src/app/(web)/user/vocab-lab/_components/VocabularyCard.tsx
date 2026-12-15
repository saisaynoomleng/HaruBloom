import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { cn } from 'cn';
import type React from 'react';
import { useDeleteVocabulary } from '../_hooks/useDeleteVocabulary';
import { DeleteEntry } from '@/components/crud/DeleteEntry';
import {
  useAddTagToVocabulary,
  useRemoveTagFromVocabulary,
} from '../_hooks/useVocabularyTagMutation';
import TagSelector from '@/components/features/TagSelector';
import {
  useRemoveFeaturedVocabulary,
  useSetFeaturedVocabulary,
} from '../_hooks/useVocabularyFeaturedMutation';
import { FeatureMarker } from '@/components/features/FeatureMarker';
import { EditVocabularyForm } from '../_forms/EditVocabularyForm';
import { useEditVocabulary } from '../_hooks/useEditVocabulary';

type VocabularyCardProps = {
  className?: string;
  name: string;
  phoneticInEnglish: string;
  phoneticInBurmese: string;
  definitionInEnglish: string;
  definitionInBurmese: string;
  isFeatured?: boolean;
  examples: string[];
  addedBy?: 'haru' | 'user';
  id: string;
  tagId?: string | null;
};

export const VocabularyCard = ({
  className,
  name,
  phoneticInBurmese,
  phoneticInEnglish,
  definitionInBurmese,
  definitionInEnglish,
  isFeatured,
  addedBy,
  examples,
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

      <CardContent className="flex flex-col gap-y-2">
        <div className="space-y-2">
          <p>{definitionInEnglish}</p>
          <p className="font-myanmar text-fs-300">{definitionInBurmese}</p>
        </div>

        <div className="space-y-2">
          <p className="font-semibold">Examples</p>

          <ul className="flower-list">
            {examples.map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ul>
        </div>
      </CardContent>

      <CardFooter className="flex flex-col gap-y-2">
        <div className="flex min-w-full justify-between gap-x-2">
          <EditVocabularyForm
            action={async (data) =>
              await editAction.mutateAsync({ id, ...data })
            }
            vocabulary={{
              name,
              phoneticInBurmese,
              phoneticInEnglish,
              definitionInBurmese,
              definitionInEnglish,
              isFeatured,
              examples,
            }}
          />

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
