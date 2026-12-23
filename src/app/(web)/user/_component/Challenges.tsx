import { cn } from 'cn';
import type React from 'react';
import { SectionTitle } from '@/components/shared/SectionTitle';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const Challenges = ({
  className,
}: {
  className?: string;
}): React.JSX.Element => {
  return (
    <Card className={cn('dashboard-section', className)}>
      <CardHeader>
        <CardTitle>
          <SectionTitle as="h2" className="capitalize">
            Challenge yourself
          </SectionTitle>
        </CardTitle>
        <CardDescription>
          <p>
            Life is about accepting the challenges along the way, choosing to
            keep moving forward. — Roy T. Bennett
          </p>
        </CardDescription>
      </CardHeader>

      <CardContent className="grid gap-4 md:grid-cols-2">
        <div className="primary-shadow flex flex-col gap-y-4 rounded-lg border p-4">
          <p className="font-header font-semibold capitalize">
            Today&apos;s Goals
          </p>
        </div>
        <div className="primary-shadow flex flex-col gap-y-4 rounded-lg border p-4">
          <p className="font-header font-semibold capitalize">
            This week&apos;s Challenges
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default Challenges;
