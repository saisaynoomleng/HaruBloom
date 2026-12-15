'use client';

import { useParams } from 'next/navigation';
import type React from 'react';
import { Bounded } from '@/components/shared/Bounded';
import { Card, CardContent } from '@/components/ui/card';
import { useGetFlashcardDetail } from '@/hooks/user/flashcard.hook';

const FlashcardDetail = (): React.JSX.Element => {
  const params = useParams<{ id: string }>();
  const { id } = params;

  const { data, isPending, isError, refetch } = useGetFlashcardDetail(id);

  if (isPending) return <p>loading...</p>;
  if (isError) return <p>error</p>;

  return (
    <Bounded as={'main'} size="md" isCentered spacing="sm">
      <Card className="dashboard-action text-fs-400">
        <CardContent>
          <p>{data?.question}</p>
          <p>{data?.answer}</p>
        </CardContent>
      </Card>
    </Bounded>
  );
};

export default FlashcardDetail;
