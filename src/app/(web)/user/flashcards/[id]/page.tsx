'use client';

import { notFound, useParams } from 'next/navigation';
import type React from 'react';
import { Bounded } from '@/components/shared/Bounded';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  useAddTagToFlashcard,
  useGetFlashcardDetail,
  useRemoveFeaturedFlashcard,
  useRemoveTagFromFlashcard,
  useSetFeaturedFlashcard,
} from '@/hooks/user/flashcard.hook';
import BackToButton from '@/components/shared/BackToButton';
import TagSelector from '@/components/features/TagSelector';
import { FeatureMarker } from '@/components/features/FeatureMarker';
import { toTitleCase } from '@/lib/formatter';

const FlashcardDetail = (): React.JSX.Element => {
  const params = useParams<{ id: string }>();
  const { id } = params;

  const { data, isPending, isError } = useGetFlashcardDetail(id);

  const addTagAction = useAddTagToFlashcard();
  const removeTagAction = useRemoveTagFromFlashcard();
  const setFeaturedAction = useSetFeaturedFlashcard();
  const removeFeaturedAction = useRemoveFeaturedFlashcard();

  if (isPending) return <p>loading...</p>;
  if (isError) return <p>error</p>;

  if (!data) return notFound();

  return (
    <Bounded as={'main'} size="md" isCentered spacing="sm">
      <div className="flex items-center justify-between gap-x-2">
        <BackToButton href="/user/flashcards" label="all flashcards" />

        <div className="flex items-center gap-x-2">
          <TagSelector
            tagId={data.tagId}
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

          <FeatureMarker
            isFav={data.isFeatured}
            addAction={async () => setFeaturedAction.mutateAsync(id)}
            removeAction={async () => removeFeaturedAction.mutateAsync(id)}
          />
        </div>
      </div>

      <Card className="dashboard-section text-fs-400">
        <CardHeader>
          <CardTitle>
            <p>{data.question}</p>
          </CardTitle>
          <CardDescription>
            <p>{data.answer}</p>
          </CardDescription>
        </CardHeader>

        <CardContent>{data.explanation}</CardContent>

        <CardFooter>
          <p>
            <span>Difficulty: </span>
            <span className="text-accent">{toTitleCase(data.difficulty)}</span>
          </p>
        </CardFooter>
      </Card>

      <Card className="dashboard-section">
        <CardHeader>
          <CardTitle>Examples</CardTitle>
        </CardHeader>

        <CardContent>
          <ul className="flower-list space-y-2">
            {data.examples.map((eg) => (
              <li key={eg}>{eg}</li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </Bounded>
  );
};

export default FlashcardDetail;
