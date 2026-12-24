'use client';

import { notFound, useParams } from 'next/navigation';
import type React from 'react';
import { IoMdFlower } from 'react-icons/io';
import { FeatureMarker } from '@/components/features/FeatureMarker';
import TagSelector from '@/components/features/TagSelector';
import { Bounded } from '@/components/shared/Bounded';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import VocabularyDetailSkeleton from '../_components/VocabularyDetailSkeleton';
import { useGetVocabDetail } from '../_hooks/useGetVocabDetail.hook';
import {
  useRemoveFeaturedVocabulary,
  useSetFeaturedVocabulary,
} from '../_hooks/useVocabularyFeaturedMutation';
import {
  useAddTagToVocabulary,
  useRemoveTagFromVocabulary,
} from '../_hooks/useVocabularyTagMutation';
import BackToButton from '@/components/shared/BackToButton';

const VocabDetailPage = (): React.JSX.Element | null => {
  const params = useParams<{ id: string }>();

  const { id } = params;

  if (!id) return notFound();

  const addTagAction = useAddTagToVocabulary();
  const removeTagAction = useRemoveTagFromVocabulary();
  const addFeaturedAction = useSetFeaturedVocabulary();
  const removeFeaturedAction = useRemoveFeaturedVocabulary();

  const { data, isPending, isError, refetch } = useGetVocabDetail(id);

  if (isPending) return <VocabularyDetailSkeleton />;

  if (isError)
    return (
      <Bounded
        as={'main'}
        className="flex min-h-screen items-center justify-center"
      >
        <p>Error Loading the vocabulary detail</p>
        <Button onClick={() => refetch()}>Try again</Button>
      </Bounded>
    );

  if (!data) return notFound();

  return (
    <Bounded as={'main'} spacing="sm">
      <div className="flex items-center justify-between">
        <BackToButton href="/user/vocab-lab" label="all vocabulary" />

        <div className="flex items-center gap-x-2">
          <FeatureMarker
            isFav={data.isFeatured}
            addAction={() => addFeaturedAction.mutateAsync(data.id)}
            removeAction={() => removeFeaturedAction.mutateAsync(data.id)}
          />

          <TagSelector
            tagId={data.tagId}
            addAction={async (tagId) =>
              addTagAction.mutateAsync({
                tagId: tagId,
                id,
              })
            }
            removeAction={async () => removeTagAction.mutateAsync(id)}
          />
        </div>
      </div>

      <Card className="dashboard-section">
        <CardHeader>
          <CardTitle className="flex items-baseline gap-x-2">
            <SectionTitle className="text-fs-500 font-semibold capitalize">
              {data.name}
            </SectionTitle>
            <p className="text-fs-300">[{data.partOfSpeech}]</p>
          </CardTitle>

          <CardDescription>
            <div className="flex items-baseline gap-x-2">
              <p>{data.phoneticInEnglish}</p>
              <p className="font-myanmar">{data.phoneticInBurmese}</p>
            </div>
          </CardDescription>
        </CardHeader>

        <CardContent>
          <ul className="flower-list flex flex-col gap-y-2">
            {data.contexts.map((context) => (
              <li key={context} className="font-myanmar">
                {context}
              </li>
            ))}
          </ul>
        </CardContent>

        <CardFooter className="flex items-center gap-x-2">
          <p>
            <span>Difficulty: </span>
            <span className="text-accent capitalize">{data.difficulty}</span>
          </p>

          <p>
            <span>Usage: </span>
            <span className="text-accent capitalize">{data.frequency}</span>
          </p>

          <p>
            <span>English Level: </span>
            <span className="text-accent capitalize">{data.level}</span>
          </p>

          <p>
            <span>Added By: </span>
            <span className="text-accent capitalize">
              {data.addedBy === 'haru' ? 'Haru' : 'You'}
            </span>
          </p>
        </CardFooter>
      </Card>

      <Card className="dashboard-section">
        <CardHeader>
          <CardTitle className="capitalize">
            <p>Definitions</p>
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          {data.definitions.map((def) => (
            <div key={def.context} className="space-y-2">
              <p className="flex items-center gap-x-2 font-semibold">
                <span>
                  <IoMdFlower aria-hidden className="text-accent" />
                </span>
                <span>{def.context}</span>

                {def.countability !== 'not_applicable' && (
                  <span className="font-normal">[{def.countability}]</span>
                )}
              </p>

              <ul className="border-accent ml-2 flex flex-col gap-y-2 border-l pl-4">
                <li>{def.english}</li>
                <li className="font-myanmar">{def.burmese}</li>
              </ul>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="dashboard-section">
        <CardHeader>
          <CardTitle className="capitalize">
            <p>Examples</p>
          </CardTitle>
        </CardHeader>

        <CardContent>
          {data.examples.map((eg) => (
            <div key={eg.burmese} className="flex gap-x-2">
              <p>
                <IoMdFlower aria-hidden className="text-accent" />
              </p>

              <div className="space-y-2">
                <p>{eg.english}</p>
                <p className="font-myanmar">{eg.burmese}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="dashboard-section">
        <CardHeader>
          <CardTitle className="capitalize">
            <p>Usages</p>
          </CardTitle>
        </CardHeader>

        <CardContent>
          <ul className="flower-list flex flex-col gap-y-2">
            {data.usages.map((usage) => (
              <li key={usage} className="first-letter:uppercase">
                {usage}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {data.collocations && (
        <Card className="dashboard-section">
          <CardHeader>
            <CardTitle className="capitalize">
              <p>Collocations</p>
            </CardTitle>
          </CardHeader>

          <CardContent>
            <ul className="flower-list flex flex-col gap-y-2">
              {data.collocations.map((collocation) => (
                <li key={collocation} className="first-letter:uppercase">
                  {collocation}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {data.wordFamilies && (
        <Card className="dashboard-section">
          <CardHeader>
            <CardTitle className="capitalize">
              <p>Word Families</p>
            </CardTitle>
          </CardHeader>

          <CardContent>
            <ul className="flower-list flex flex-col gap-y-2">
              {data.wordFamilies.map((wordFamily) => (
                <li
                  key={`${wordFamily.name}-${wordFamily.partOfSpeech}`}
                  className="flex items-center gap-x-2"
                >
                  <span className="first-letter:uppercase">
                    {wordFamily.name}
                  </span>
                  <span>[{wordFamily.partOfSpeech}]</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {data.synonyms && (
        <Card className="dashboard-section">
          <CardHeader>
            <CardTitle className="capitalize">
              <p>Synonyms</p>
            </CardTitle>
          </CardHeader>

          <CardContent>
            <ul className="flower-list flex flex-col gap-y-2">
              {data.synonyms.map((synonym) => (
                <li key={synonym} className="first-letter:uppercase">
                  {synonym}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {data.antonyms && (
        <Card className="dashboard-section">
          <CardHeader>
            <CardTitle className="capitalize">
              <p>Antonyms</p>
            </CardTitle>
          </CardHeader>

          <CardContent>
            <ul className="flower-list flex flex-col gap-y-2">
              {data.antonyms.map((antonym) => (
                <li key={antonym} className="first-letter:uppercase">
                  {antonym}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </Bounded>
  );
};

export default VocabDetailPage;
