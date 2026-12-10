import type React from 'react';
import { Skeleton } from '../ui/skeleton';
import { SidebarMenuItem } from '../ui/sidebar';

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
