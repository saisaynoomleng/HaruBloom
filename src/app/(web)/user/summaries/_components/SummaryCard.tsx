'use client';

import { cn } from 'cn';
import Link from 'next/link';
import type React from 'react';
import { DeleteEntry } from '@/components/crud/DeleteEntry';
import { FeatureMarker } from '@/components/features/FeatureMarker';
import TagSelector from '@/components/features/TagSelector';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import {
  useAddTagToSummary,
  useDeleteSummary,
  useRemoveFeaturedSummary,
  useRemoveTagFromSummary,
  useSetFeaturedSummary,
} from '@/hooks/user/summaries.hook';
import { toTitleCase } from '@/lib/formatter';

type SummaryCardProps = {
  className?: string;
  id: string;
  tagId?: string | null;
  title: string;
  overview: string;
  isFeatured: boolean;
};

export const SummaryCard = ({
  title,
  className,
  id,
  tagId,
  overview,
  isFeatured,
}: SummaryCardProps): React.JSX.Element => {
  const setFeaturedAction = useSetFeaturedSummary();
  const removeFeaturedAction = useRemoveFeaturedSummary();

  const deleteAction = useDeleteSummary();
  const addTagAction = useAddTagToSummary();
  const removeTagAction = useRemoveTagFromSummary();

  return (
    <Card
      className={cn(
        'dashboard-section flex flex-col justify-between',
        className,
      )}
    >
      <CardHeader className="flex justify-end">
        <FeatureMarker
          isFav={isFeatured}
          addAction={async () => setFeaturedAction.mutateAsync(id)}
          removeAction={async () => removeFeaturedAction.mutateAsync(id)}
        />
      </CardHeader>

      <CardContent>
        <div className="flex flex-col items-center justify-center gap-y-2 text-center">
          <p className="font-semibold">{toTitleCase(title)}</p>
          <p className="line-clamp-4">{overview}</p>
        </div>
      </CardContent>

      <CardFooter className="flex items-center justify-between">
        <Button asChild className="shadow-none!">
          <Link href={`/user/summaries/${id}`}>Detail</Link>
        </Button>

        <div className="flex items-center gap-x-2">
          <TagSelector
            tagId={tagId}
            addAction={async (tagId) =>
              addTagAction.mutateAsync({ tagId, summaryId: id })
            }
            removeAction={async () =>
              removeTagAction.mutateAsync({ summaryId: id })
            }
          />

          <DeleteEntry action={async () => deleteAction.mutateAsync(id)} />
        </div>
      </CardFooter>
    </Card>
  );
};
