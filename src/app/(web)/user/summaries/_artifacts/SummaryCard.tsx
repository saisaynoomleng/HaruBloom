'use client';

import { DeleteEntry } from '@/components/crud/DeleteEntry';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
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
  createdAt: Date;
};

export const SummaryCard = ({
  title,
  className,
  id,
  tagId,
  overview,
  isFeatured,
  createdAt,
}: SummaryCardProps): React.JSX.Element => {
  return (
    <Card className={cn('dashboard-section', className)}>
      <CardHeader>
        <p>Created on {formatDateUS(createdAt)}</p>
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
      </CardFooter>
    </Card>
  );
};
