import {
  Card,
  CardContent,
  CardDescription,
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
        <CardTitle className="font-header font-semibold">
          <span>{name}</span>
          {addedBy && <span>{addedBy === 'haru' ? 'Haru' : 'You'}</span>}
        </CardTitle>
        <CardDescription className="flex items-center gap-x-2 font-semibold">
          <p>{phoneticInBurmese}</p>
          <p>{phoneticInEnglish}</p>
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="grid gap-y-2 md:grid-cols-2 md:gap-x-2">
          <p>{definitionInEnglish}</p>
          <p className="font-myanmar">{definitionInBurmese}</p>
        </div>

        <div className="space-y-4">
          <p className="font-semibold">Examples</p>

          <ul className="flower-list">
            {examples.map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};
