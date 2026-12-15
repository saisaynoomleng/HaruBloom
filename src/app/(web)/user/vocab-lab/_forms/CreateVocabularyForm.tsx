'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { cn } from 'cn';
import type React from 'react';
import { useState } from 'react';
import { type SubmitHandler, useForm } from 'react-hook-form';
import CreateEntryButton from '@/components/crud/CreateEntryButton';
import { Dialog } from '@/components/ui/dialog';
import type { ActionResponse } from '@/lib/types';
import {
  type VocabularyFormInput,
  VocabularyFormSchema,
} from '@/lib/zod-schema';
import { VocabularyForm } from './VocabularyForm';

type CreateVocabularyFormProps = {
  className?: string;
  action: (data: VocabularyFormInput) => Promise<ActionResponse>;
};

export const CreateVocabularyForm = ({
  className,
  action,
}: CreateVocabularyFormProps): React.JSX.Element => {
  const [open, setOpen] = useState<boolean>(false);

  const form = useForm<VocabularyFormInput>({
    resolver: zodResolver(VocabularyFormSchema),
    defaultValues: {
      name: '',
      phoneticInBurmese: '',
      phoneticInEnglish: '',
      definitionInBurmese: '',
      definitionInEnglish: '',
      isFeatured: false,
      examples: [],
    },
  });

  const onSubmit: SubmitHandler<VocabularyFormInput> = async (data) => {
    await action(data);
    form.reset();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <CreateEntryButton label="New Vocabulary" />

      <VocabularyForm
        setOpen={setOpen}
        className={cn('h-[80dvh] overflow-y-auto', className)}
        onSubmit={onSubmit}
        formLabel="Create New Vocabulary"
        submitLabel="Create"
        form={form}
      />
    </Dialog>
  );
};
