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
import { useDeleteVocabulary } from '../_hooks/useDeleteVocabulary';
import { DeleteEntry } from '@/components/crud/DeleteEntry';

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
  id: string;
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
  id,
}: VocabularyCardProps): React.JSX.Element => {
  const deleteAction = useDeleteVocabulary();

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

      <CardFooter className="flex items-center justify-between">
        <p>
          <span className="text-fs-300">added by </span>
          <span className="text-accent">
            {addedBy === 'haru' ? 'Haru' : 'You'}
          </span>
        </p>

        <div className="flex items-center gap-x-2">
          <DeleteEntry action={async () => deleteAction.mutateAsync(id)} />
        </div>
      </CardFooter>
    </Card>
  );
};
