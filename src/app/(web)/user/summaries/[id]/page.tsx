'use client';

import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';
import type React from 'react';
import { FeatureMarker } from '@/components/features/FeatureMarker';
import TagSelector from '@/components/features/TagSelector';
import BackToButton from '@/components/shared/BackToButton';
import { Bounded } from '@/components/shared/Bounded';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  useAddTagToSummary,
  useGetSummaryDetail,
  useRemoveFeaturedSummary,
  useRemoveTagFromSummary,
  useSetFeaturedSummary,
} from '@/hooks/user/summaries.hook';
import { formatDateUS, replaceUnderscore, toTitleCase } from '@/lib/formatter';
import SummaryDetailSkeleton from '../_components/SummaryDetailSkeleton';

const SummaryDetailPage = (): React.JSX.Element => {
  const params = useParams<{ id: string }>();

  const addTagAction = useAddTagToSummary();
  const removeTagAction = useRemoveTagFromSummary();
  const setFeatureAction = useSetFeaturedSummary();
  const removeFeatureAction = useRemoveFeaturedSummary();

  const { id } = params;

  const {
    data: summary,
    isPending,
    isError,
    refetch,
  } = useGetSummaryDetail(id);

  if (isPending) {
    return <SummaryDetailSkeleton />;
  }

  if (isError) {
    return (
      <Bounded
        as={'main'}
        size="md"
        isCentered
        className="flex min-h-dvh items-center justify-center"
      >
        <p>Error loading Summary</p>
        <Button onClick={() => refetch()}>Try again.</Button>
      </Bounded>
    );
  }

  if (!summary) return notFound();

  const {
    tagId,
    title,
    overview,
    importantPoints,
    furtherReadings,
    learningTips,
    mistakes,
    isFeatured,
    isArchived,
    nextReviewAt,
    lastReviewAt,
    createdAt,
    vocabulary,
  } = summary;

  return (
    <Bounded as={'main'} size="md" isCentered spacing="sm">
      <BackToButton label="All Summaries" href="/user/summaries" />

      <div className="flex items-center justify-between">
        <SectionTitle as="h2">{title}</SectionTitle>

        <FeatureMarker
          isFav={isFeatured}
          addAction={async () => setFeatureAction.mutateAsync(id)}
          removeAction={async () => removeFeatureAction.mutateAsync(id)}
          side="bottom"
        />
      </div>

      <div className="flex items-center justify-between gap-x-2">
        <TagSelector
          tagId={tagId}
          addAction={async (tagId) =>
            addTagAction.mutateAsync({ tagId, summaryId: id })
          }
          removeAction={async () =>
            removeTagAction.mutateAsync({ summaryId: id })
          }
        />
        <p className="decoration-accent underline underline-offset-4">
          {formatDateUS(createdAt)}
        </p>
      </div>

      <Card className="dashboard-section">
        <CardContent>
          <div className="space-y-2">
            <SectionTitle as="h3">Overview</SectionTitle>
            <p className="prose prose-md min-w-full">{overview}</p>
          </div>
        </CardContent>
      </Card>

      <Card className="dashboard-section">
        <CardContent className="space-y-4">
          <SectionTitle as="h3">Important Points</SectionTitle>
          <ul className="flower-list">
            {importantPoints.map((point, i) => (
              <li key={i} className="text-fs-400">
                {point}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {mistakes && mistakes?.length > 0 && (
        <Card className="dashboard-section text-fs-400">
          <CardContent className="space-y-4">
            <SectionTitle as="h3">Mistakes</SectionTitle>
            <ul className="flower-list">
              {mistakes.map((mistake, i) => (
                <li key={i} className="text-fs-400">
                  <p>Original: {mistake.original}</p>
                  <p>Correction: {mistake.correction}</p>
                  <p>Explanation: {mistake.explanation}</p>
                  <p>
                    Category: {toTitleCase(replaceUnderscore(mistake.category))}
                  </p>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      <Card className="dashboard-section text-fs-400">
        <CardContent className="space-y-4">
          <SectionTitle as="h2">Important Vocabulary</SectionTitle>

          <div className="grid gap-2 md:grid-cols-2">
            {vocabulary.map((vocabulary) => (
              <div
                key={vocabulary.id}
                className="dashboard-section space-y-2 px-4 py-2"
              >
                <div className="flex items-baseline gap-x-2">
                  <p className="font-header font-semibold">{vocabulary.name}</p>
                  <p>{vocabulary.phoneticInEnglish}</p>
                  <p className="font-myanmar text-fs-300">
                    {vocabulary.phoneticInBurmese}
                  </p>
                </div>

                <p>{vocabulary.definitionInEnglish}</p>
                <p className="font-myanmar text-fs-300">
                  {vocabulary.definitionInBurmese}
                </p>

                <div className="space-y-2">
                  <p>Examples</p>
                  <ul className="flower-list">
                    {vocabulary.examples.map((e, i) => (
                      <li key={i}>{e}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="dashboard-section">
        <CardContent className="space-y-4">
          <SectionTitle as="h3">Learning tips</SectionTitle>
          <ul className="flower-list">
            {learningTips.map((tip, i) => (
              <li key={i} className="text-fs-400">
                {tip}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {furtherReadings && furtherReadings.length > 0 && (
        <Card className="dashboard-section">
          <CardContent className="space-y-4">
            <SectionTitle as="h3">Further Readings</SectionTitle>
            <ul className="flower-list">
              {furtherReadings.map((reading, i) => (
                <li key={i} className="text-fs-400">
                  <Link
                    href={reading}
                    className="decoration-accent block w-fit underline-offset-4 hover:underline"
                    target="_blank"
                    rel="nofollow noreferrer"
                  >
                    {reading}
                  </Link>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </Bounded>
  );
};

export default SummaryDetailPage;
