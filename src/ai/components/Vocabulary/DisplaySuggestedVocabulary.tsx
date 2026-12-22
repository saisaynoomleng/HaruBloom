import type { SuggestVocabularyOutputResult } from '@/ai/schemas/vocabulary.schema';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { cn } from 'cn';
import type React from 'react';

export const DisplaySuggestedVocabulary = ({
  vocabulary,
}: SuggestVocabularyOutputResult): React.JSX.Element => {
  return (
    <div className="chat-card rounded-lg p-4">
      {vocabulary.map((vocab, i) => {
        const isLast = i === vocabulary.length - 1;

        return (
          <div
            key={vocab.name}
            className={cn('space-y-4', isLast ? 'border-b-0' : 'border-b pb-4')}
          >
            <div className="mt-2 flex items-baseline gap-x-2">
              <p className="text-fs-500">{vocab.name}</p>
              <p className="text-foreground/80 text-fs-300">
                [{vocab.partOfSpeech}]
              </p>
            </div>
            <div className="space-y-2">
              <p>{vocab.definitionInEnglish}</p>
              <p className="font-myanmar">{vocab.definitionInBurmese}</p>
            </div>

            <div className="space-y-2">
              <p>Examples</p>
              <ul className="flower-list flex flex-col gap-y-2">
                {vocab.examples.map((eg) => (
                  <li key={eg}>{eg}</li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}
    </div>
  );
};
