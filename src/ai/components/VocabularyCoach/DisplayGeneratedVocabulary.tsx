import type { GenerateVocabularyResult } from '@/ai/agents/vocabulary/schema';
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

export const DisplayGeneratedVocabulary = (
  props: GenerateVocabularyResult,
): React.JSX.Element => {
  console.dir(props, { depth: null });

  const {
    name,
    contexts,
    partOfSpeech,
    phoneticInBurmese,
    phoneticInEnglish,
    definitions,
    examples,
  } = props;

  return (
    <Card className={cn('dashboard-section text-foreground ml-4 max-w-md')}>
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
          {definitions.map((def) => (
            <ul className="flower-list space-y-2 border p-2" key={def.burmese}>
              <li>{def.context}</li>
              <li>{def.english}</li>
              <li>{def.burmese}</li>
              <li>{def.countability}</li>
            </ul>
          ))}
        </div>

        <div className="flex flex-col gap-y-2">
          {examples.map((eg) => (
            <div className="space-y-2" key={eg.burmese}>
              <p>{eg.english}</p>
              <p>{eg.burmese}</p>
            </div>
          ))}
        </div>
      </CardContent>

      <CardFooter>
        <Button variant={'success'}>Save to Vocab Lab</Button>
        <Button variant={'outline'}>Not now</Button>
      </CardFooter>
    </Card>
  );
};
