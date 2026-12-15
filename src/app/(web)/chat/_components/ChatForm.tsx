'use client';

import { clsx, twMerge } from 'cn';
import type React from 'react';
import { useRef } from 'react';
import { IoSend, IoStop } from 'react-icons/io5';
import { Loading } from '@/components/shared/Loading';
import { Button } from '@/components/ui/button';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from '@/components/ui/input-group';
import { useCreateSummary } from '@/hooks/user/summaries.hook';

type ChatFormProps = {
  onSubmit: (e: React.SubmitEvent) => void;
  className?: string;
  text: string;
  setText: React.Dispatch<React.SetStateAction<string>>;
  loading: boolean;
  chatId: string;
};

const ChatForm = ({
  chatId,
  className,
  onSubmit,
  text = '',
  setText,
  loading,
}: ChatFormProps): React.JSX.Element => {
  const formRef = useRef<HTMLFormElement>(null);

  const summarizedAction = useCreateSummary();

  return (
    <form
      noValidate
      ref={formRef}
      className={twMerge(clsx('mt-auto w-full shrink-0 pt-4', className))}
      onSubmit={onSubmit}
    >
      <InputGroup>
        <InputGroupTextarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Want to talk about your last trip?"
          className="text-fs-500 p-3"
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              formRef.current?.requestSubmit();
            }
          }}
        />

        <InputGroupAddon align={'block-end'} className="p-2">
          <InputGroupButton asChild>
            <Button
              variant={'default'}
              onClick={() => summarizedAction.mutateAsync({ chatId })}
              disabled={summarizedAction.isPending}
            >
              {summarizedAction.isPending ? <Loading /> : 'Summarize Chat'}
            </Button>
          </InputGroupButton>

          <InputGroupButton asChild className="ml-auto">
            {loading ? (
              <Button
                variant={'destructive'}
                type="button"
                onClick={() => stop()}
              >
                <IoStop aria-hidden />
              </Button>
            ) : (
              <Button type="submit" className="size-10">
                <IoSend aria-hidden />
                <span className="sr-only">send</span>
              </Button>
            )}
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </form>
  );
};

export default ChatForm;
