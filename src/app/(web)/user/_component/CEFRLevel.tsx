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

const CEFRLevel = ({
  className,
}: {
  className?: string;
}): React.JSX.Element => {
  return (
    <Card className={cn('dashboard-section', className)}>
      <CardHeader>
        <CardTitle>
          <SectionTitle as="h2" className="capitalize">
            From Seed to Bloom
          </SectionTitle>
        </CardTitle>
        <CardDescription>
          <p>
            English learning is a journey with six steps, called CEFR levels.
            They go from A1 (just starting) to C2 (near-native). Each step
            builds on the last, so there&apos;s no need to rush. See where you
            are now and what comes next.
          </p>
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4"></div>
      </CardContent>
    </Card>
  );
};

export default CEFRLevel;
