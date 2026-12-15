import { clsx, twMerge } from 'cn';
import type React from 'react';
import { IoMdChatbubbles } from 'react-icons/io';
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty';

type EmptyChatProps = {
  className?: string;
};

const EmptyChat = ({ className }: EmptyChatProps): React.JSX.Element => {
  return (
    <Empty className={twMerge(clsx('h-full', className))}>
      <EmptyHeader>
        <EmptyMedia variant="icon" className="bg-accent size-10 rounded-lg">
          <IoMdChatbubbles aria-hidden />
        </EmptyMedia>

        <EmptyTitle>What should we practice today?</EmptyTitle>

        <EmptyDescription>
          Ask Haru anything about English. Practice speaking, learn new
          vocabulary, or improve your grammar. Make mistakes, ask questions, and
          learn at your own pace.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
};

export default EmptyChat;
