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

const Blooms = ({ className }: { className?: string }): React.JSX.Element => {
  return (
    <Card className={cn('dashboard-section', className)}>
      <CardHeader>
        <CardTitle>
          <SectionTitle as="h2" className="capitalize">
            Your Blooms
          </SectionTitle>
        </CardTitle>
        <CardDescription>
          <p>Small wins add up. Here&apos;s what you&apos;ve earned.</p>
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="flex flex-wrap items-center gap-4"></div>
      </CardContent>
    </Card>
  );
};

export default Blooms;
