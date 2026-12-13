'use client';

import { DeleteEntry } from '@/components/crud/DeleteEntry';
import { FeatureMarker } from '@/components/features/FeatureMarker';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import {
  useDeleteSummary,
  useRemoveFeaturedSummary,
  useSetFeaturedSummary,
} from '@/hooks/user/summaries.hook';
import { formatDateUS, toTitleCase } from '@/lib/formatter';
import { cn } from 'cn';
import Link from 'next/link';
import type React from 'react';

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

  return (
    <Card className={cn('dashboard-section', className)}>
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
          <DeleteEntry action={async () => deleteAction.mutateAsync(id)} />
        </div>
      </CardFooter>
    </Card>
  );
};
