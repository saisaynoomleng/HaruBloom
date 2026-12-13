import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { cn } from 'cn';
import type React from 'react';

type VocabularyCardProps = {
  className?: string;
  name: string;
  phoneticInEnglish: string;
  phoneticInBurmese: string;
  definitionInEnglish: string;
  definitionInBurmese: string;
  isFeatured?: boolean;
  examples: string[];
  addedBy?: 'haru' | 'user';
};

export const VocabularyCard = ({
  className,
  name,
  phoneticInBurmese,
  phoneticInEnglish,
  definitionInBurmese,
  definitionInEnglish,
  isFeatured,
  addedBy,
  examples,
}: VocabularyCardProps): React.JSX.Element => {
  return (
    <Card className={cn('dashboard-section', className)}>
      <CardHeader>
        <CardTitle className="font-header font-semibold lowercase">
          <p>{name}</p>
        </CardTitle>
        <CardDescription className="flex items-center gap-x-2 font-semibold">
          <p>{phoneticInEnglish}</p>
          <p>{phoneticInBurmese}</p>
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-y-2">
        <div className="space-y-2">
          <p>{definitionInEnglish}</p>
          <p className="font-myanmar text-fs-300">{definitionInBurmese}</p>
        </div>

        <div className="space-y-2">
          <p className="font-semibold">Examples</p>

          <ul className="flower-list">
            {examples.map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ul>
        </div>
      </CardContent>

      <CardFooter>
        <p>
          <span className="text-fs-300">added by </span>
          <span className="text-accent">
            {addedBy === 'haru' ? 'Haru' : 'You'}
          </span>
        </p>
      </CardFooter>
    </Card>
  );
};
