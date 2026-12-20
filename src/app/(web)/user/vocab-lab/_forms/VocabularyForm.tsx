'use client';

import { cn } from 'cn';
import type React from 'react';
import {
  Controller,
  type SubmitHandler,
  type UseFormReturn,
  useWatch,
} from 'react-hook-form';
import { FormCheckboxField } from '@/components/forms/FormCheckboxField';
import { FormTextareaField } from '@/components/forms/FormTextareaField';
import { FormTextField } from '@/components/forms/FormTextField';
import { SubmitButton } from '@/components/shared/SubmitButton';
import { Button } from '@/components/ui/button';
import {
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Field, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import type { VocabularyFormInput } from '@/lib/zod-schema';
import { FormTextArrayField } from '@/components/forms/FormTextArrayField';

type VocabularyFormProps = {
  className?: string;
  form: UseFormReturn<VocabularyFormInput>;
  onSubmit: SubmitHandler<VocabularyFormInput>;
  formLabel: string;
  submitLabel: string;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

export const VocabularyForm = ({
  className,
  form,
  onSubmit,
  formLabel,
  submitLabel,
  setOpen,
}: VocabularyFormProps) => {
  const { isSubmitting } = form.formState;

  return (
    <DialogContent>
      <form
        noValidate
        className={cn('generic-form', className)}
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <DialogHeader>
          <DialogTitle>{formLabel}</DialogTitle>
        </DialogHeader>

        <FormTextField
          name="name"
          control={form.control}
          label="Name"
          type="text"
        />

        <FormTextField
          name="phoneticInEnglish"
          label="Phonetic In English"
          type="text"
          control={form.control}
        />

        <FormTextField
          name="phoneticInBurmese"
          label="Phonetic In Burmese"
          type="text"
          control={form.control}
        />

        <FormCheckboxField
          name="isFeatured"
          control={form.control}
          label="Add to Featured list"
        />

        <FormTextArrayField
          name="contexts"
          control={form.control}
          addLabel="Add new Definition"
          description="Add definition in Burmese"
          label="Definitions"
        />

        <Field orientation={'horizontal'}>
          <SubmitButton isPending={isSubmitting} onClick={() => setOpen(false)}>
            {submitLabel}
          </SubmitButton>
        </Field>
      </form>
    </DialogContent>
  );
};
