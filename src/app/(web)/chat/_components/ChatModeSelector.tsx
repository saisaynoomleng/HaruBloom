'use client';

import { cn } from 'cn';
import { useRouter, useSearchParams } from 'next/navigation';
import type React from 'react';
import { useState } from 'react';
import { VscSettingsGear } from 'react-icons/vsc';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Field, FieldLabel } from '@/components/ui/field';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { ChatMode, ChatStyle, FilterList } from '@/lib/types';

type ChatModeSelectorProps = {
  className?: string;
};

const MODE_LIST: FilterList[] = [
  { title: 'Free conversation', searchParams: 'free_conversation' },
  { title: 'Grammar', searchParams: 'grammar' },
  { title: 'Role Play', searchParams: 'role_play' },
  { title: 'Test Prep', searchParams: 'test_prep' },
  { title: 'Vocabulary', searchParams: 'vocabulary' },
];

const STYLE_LIST: FilterList[] = [
  { title: 'Gentle', searchParams: 'gentle' },
  { title: 'Detailed', searchParams: 'detailed' },
  { title: 'Strict', searchParams: 'strict' },
];

export const ChatModeSelector = ({
  className,
}: ChatModeSelectorProps): React.JSX.Element => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const mode = (searchParams.get('mode') ?? 'free_conversation') as ChatMode;
  const style = (searchParams.get('style') ?? 'gentle') as ChatStyle;

  const [currentMode, setCurrentMode] = useState<ChatMode>(mode);
  const [currentStyle, setCurrentStyle] = useState<ChatStyle>(style);

  const onSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();

    const params = new URLSearchParams(searchParams.toString());

    params.set('mode', currentMode);
    params.set('style', currentStyle);

    return router.push(`/chat?${params.toString()}`);
  };

  return (
    <div className={cn('', className)}>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="filter">
            <span>
              <VscSettingsGear />
            </span>
            <span>Chat Settings</span>
          </Button>
        </DialogTrigger>

        <DialogContent>
          <form noValidate className="generic-form" onSubmit={onSubmit}>
            <DialogHeader>
              <DialogTitle>Change chat setting</DialogTitle>
              <DialogDescription>
                Your mode and correction style are locked once a chat starts.
                Want to change them? Exit the chat and start a new one.
              </DialogDescription>
            </DialogHeader>

            <Field>
              <FieldLabel htmlFor="mode">Chat Mode</FieldLabel>

              <Select
                defaultValue={mode}
                name="mode"
                onValueChange={(value) => setCurrentMode(value as ChatMode)}
              >
                <SelectTrigger>
                  <SelectValue placeholder={'Mode'} />
                </SelectTrigger>

                <SelectContent>
                  {MODE_LIST.map((list) => (
                    <SelectItem
                      key={list.searchParams}
                      value={list.searchParams}
                    >
                      {list.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>

            <Field>
              <FieldLabel htmlFor="mode">Correction Style</FieldLabel>

              <Select
                defaultValue={style}
                name="style"
                onValueChange={(value) => setCurrentStyle(value as ChatStyle)}
              >
                <SelectTrigger>
                  <SelectValue placeholder={'Style'} />
                </SelectTrigger>

                <SelectContent>
                  {STYLE_LIST.map((list) => (
                    <SelectItem
                      key={list.searchParams}
                      value={list.searchParams}
                    >
                      {list.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>

            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant={'outline'}>
                  Close
                </Button>
              </DialogClose>
              <Button>Change Setting</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};
