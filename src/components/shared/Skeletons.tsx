import type React from 'react';
import { SidebarMenuItem } from '../ui/sidebar';
import { Skeleton } from '../ui/skeleton';

export const BloomlistSkeleton = (): React.JSX.Element => {
  return (
    <div className="space-y-4">
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-14 w-full" />
    </div>
  );
};

export const BloomlistTitleSkeleton = (): React.JSX.Element => {
  return <Skeleton className="h-5 w-30" />;
};

export const TodoListSkeleton = (): React.JSX.Element => {
  return (
    <div className="space-y-4">
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-14 w-full" />
    </div>
  );
};

export const ChatHistorySkeleton = (): React.JSX.Element => {
  return (
    <>
      {Array.from({ length: 10 }, (_, i) => (
        <SidebarMenuItem key={i}>
          <Skeleton className="h-5 w-full" />
        </SidebarMenuItem>
      ))}
    </>
  );
};

export const BloomtagsSkeleton = (): React.JSX.Element => {
  return (
    <div className="col-span-full grid gap-y-4 md:grid-cols-3 md:gap-x-4 lg:grid-cols-4">
      {Array.from({ length: 12 }, (_, i) => (
        <Skeleton key={i} className="h-40 w-full" />
      ))}
    </div>
  );
};

export const FlashcardsSkeleton = (): React.JSX.Element => {
  return (
    <div className="col-span-full grid gap-y-4 md:grid-cols-2 md:gap-x-4">
      {Array.from({ length: 12 }, (_, i) => (
        <Skeleton key={i} className="h-40 w-full" />
      ))}
    </div>
  );
};

export const SummariesSkeleton = (): React.JSX.Element => {
  return (
    <div className="grid gap-y-4 md:grid-cols-2 md:gap-x-4">
      {Array.from({ length: 12 }, (_, i) => (
        <Skeleton key={i} className="h-40 w-full" />
      ))}
    </div>
  );
};

export const VocabularySkeleton = (): React.JSX.Element => {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {Array.from({ length: 20 }, (_, i) => (
        <Skeleton key={i} className="h-60 w-full" />
      ))}
    </div>
  );
};
