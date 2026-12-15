'use client';

import { Button } from '@/components/ui/button';
import { Dialog, DialogTrigger } from '@/components/ui/dialog';
import type { ActionResponse } from '@/lib/types';
import {
  VocabularyFormSchema,
  type VocabularyFormInput,
} from '@/lib/zod-schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { VocabularyForm } from './VocabularyForm';
import { useEffect, useState } from 'react';
import { cn } from 'cn';

type EditVocabularyFormProps = {
  className?: string;
  action: (data: VocabularyFormInput) => Promise<ActionResponse>;
  vocabulary: VocabularyFormInput;
};

export const EditVocabularyForm = ({
  className,
  action,
  vocabulary,
}: EditVocabularyFormProps) => {
  const [open, setOpen] = useState<boolean>(false);

  const DEFAULTS = {
    name: vocabulary.name ?? '',
    phoneticInEnglish: vocabulary.phoneticInEnglish ?? '',
    phoneticInBurmese: vocabulary.phoneticInBurmese ?? '',
    definitionInBurmese: vocabulary.definitionInBurmese ?? '',
    definitionInEnglish: vocabulary.definitionInEnglish ?? '',
    isFeatured: vocabulary.isFeatured ?? false,
    examples: [...vocabulary.examples],
  };

  const form = useForm<VocabularyFormInput>({
    resolver: zodResolver(VocabularyFormSchema),
    defaultValues: DEFAULTS,
  });

  const onSubmit: SubmitHandler<VocabularyFormInput> = async (data) => {
    return await action(data);
  };

  useEffect(() => {
    form.reset(DEFAULTS);
  }, [vocabulary]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="shadow-none!">Edit</Button>
      </DialogTrigger>

      <VocabularyForm
        className={cn('h-[80dvh] overflow-y-auto', className)}
        setOpen={setOpen}
        form={form}
        onSubmit={onSubmit}
        formLabel={`Edit ${vocabulary.name}`}
        submitLabel="Edit"
      />
    </Dialog>
  );
};
