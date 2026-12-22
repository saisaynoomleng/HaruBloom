import type { CompareVocabularyOutputResult } from '@/ai/schemas/vocabulary.schema';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import type React from 'react';

export const DisplayVocabularyComparison = ({
  vocabulary,
  comparison,
}: CompareVocabularyOutputResult): React.JSX.Element => {
  return (
    <Card className="chat-card">
      <CardHeader>
        <CardTitle className="capitalize">Detail Comparison</CardTitle>
        <CardDescription className="text-foreground">
          <ul className="flower-list flex flex-col gap-y-2">
            {comparison.map((compare) => (
              <li key={compare} className="text-fs-400">
                {compare}
              </li>
            ))}
          </ul>
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <Table className="table-fixed border-collapse">
          <TableHeader>
            <TableRow>
              <TableHead>Word</TableHead>
              <TableHead>Usage</TableHead>
              <TableHead>Formailty</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {vocabulary.map((vocab) => (
              <TableRow key={vocab.name}>
                <TableCell className="capitalize">{vocab.name}</TableCell>
                <TableCell className="wrap-break-word whitespace-normal">
                  {vocab.usage}
                </TableCell>
                <TableCell>{vocab.formality}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <div className="space-y-2">
          <p className="font-semibold">Examples</p>
          <ul className="flower-list flex flex-col gap-y-2">
            {vocabulary.map((vocab) => (
              <li key={vocab.name} className="text-fs-400">
                {vocab.example}
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};
