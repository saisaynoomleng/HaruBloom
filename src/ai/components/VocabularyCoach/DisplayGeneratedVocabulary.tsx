'use client';

import { useSaveVocabulary } from '@/ai/hooks/useSaveVocabulary.hook';
import type { GenerateVocabularyResult } from '@/ai/schemas/vocabulary.schema';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { cn } from 'cn';
import type React from 'react';
import { IoMdFlower } from 'react-icons/io';

export const DisplayGeneratedVocabulary = (
  data: GenerateVocabularyResult,
): React.JSX.Element => {
  const saveAction = useSaveVocabulary();

  const {
    name,
    contexts,
    partOfSpeech,
    phoneticInBurmese,
    phoneticInEnglish,
    definitions,
    examples,
  } = data;

  return (
    <Card className={cn('dashboard-section text-foreground text-fs-400 mx-4')}>
      <CardHeader>
        <CardTitle className="flex items-center gap-x-1 lowercase">
          <p className="font-semibold">{name}</p>
          <p>({partOfSpeech})</p>
        </CardTitle>

        <CardDescription className="flex items-center gap-x-2">
          <p>{phoneticInBurmese}</p>
          <p>{phoneticInEnglish}</p>
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-y-4">
        <ul className="flower-list flex flex-col gap-y-4">
          {contexts.map((context) => (
            <li key={context} className="font-myanmar">
              {context}
            </li>
          ))}
        </ul>

        <Separator orientation="horizontal" />

        <div className="flower-list flex flex-col gap-y-2">
          <p className="font-semibold">Definitions</p>
          {definitions.map((def) => (
            <div className="space-y-2" key={def.burmese}>
              <p className="flex items-center gap-x-2">
                <span>
                  <IoMdFlower aria-hidden className="text-accent" />
                </span>
                <span>{def.context}</span>
                <span
                  className={cn(
                    'text-foreground/80',
                    def.countability === 'not_applicable' && 'hidden',
                  )}
                >
                  [{def.countability}]
                </span>
              </p>
              <div className="border-accent ml-2 space-y-2 border-l pl-4">
                <p className="text-fs-500">{def.english}</p>
                <p className="font-myanmar">{def.burmese}</p>
              </div>
            </div>
          ))}
        </div>

        <Separator orientation="horizontal" />

        <div className="flower-list flex flex-col gap-y-2">
          <p className="font-semibold">Examples</p>
          {examples.map((eg) => (
            <div className="space-y-2" key={eg.burmese}>
              <p className="flex items-center gap-x-2">
                <span>
                  <IoMdFlower aria-hidden className="text-accent" />
                </span>
              </p>

              <div className="border-accent ml-2 space-y-2 border-l pl-4">
                <p className="text-fs-500">{eg.english}</p>
                <p className="font-myanmar">{eg.burmese}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>

      <CardFooter>
        <Button
          variant={'success'}
          onClick={async () => await saveAction.mutateAsync(data)}
        >
          Save to Vocab Lab
        </Button>
      </CardFooter>
    </Card>
  );
};
