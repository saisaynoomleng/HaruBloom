'use client';

import CreateEntryButton from '@/components/crud/CreateEntryButton';
import { Dialog } from '@/components/ui/dialog';
import type { ActionResponse } from '@/lib/types';
import {
  type VocabularyFormInput,
  VocabularyFormSchema,
} from '@/lib/zod-schema';
import { zodResolver } from '@hookform/resolvers/zod';
import type React from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { VocabularyForm } from './VocabularyForm';

type CreateVocabularyFormProps = {
  className?: string;
  action: (data: VocabularyFormInput) => Promise<ActionResponse>;
};

export const CreateVocabularyForm = ({
  className,
  action,
}: CreateVocabularyFormProps): React.JSX.Element => {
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
  };

  return (
    <Dialog>
      <CreateEntryButton label="New Vocabulary" />

      <VocabularyForm
        onSubmit={onSubmit}
        formLabel="Create New Vocabulary"
        submitLabel="Create"
        form={form}
      />
    </Dialog>
  );
};
