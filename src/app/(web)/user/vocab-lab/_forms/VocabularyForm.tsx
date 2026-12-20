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
import type { VocabularyFormInput } from '@/lib/validations.schema';
import { FormTextArrayField } from '@/components/forms/FormTextArrayField';
import { FormSelectField } from '@/components/forms/FormSelectField';
import type { FormSelectList } from '@/lib/types';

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

  const PartOfSpeechList: FormSelectList[] = [
    { label: 'Noun', value: 'noun' },
    { label: 'Pronoun', value: 'pronoun' },
    { label: 'Verb', value: 'verb' },
    { label: 'Adjective', value: 'adjective' },
    { label: 'Adverb', value: 'adverb' },
    { label: 'Preposition', value: 'preposition' },
    { label: 'Conjunction', value: 'conjunction' },
    { label: 'Interjection', value: 'interjection' },
  ];

  const DifficultyList: FormSelectList[] = [
    { label: 'Beginner', value: 'beginner' },
    { label: 'Intermediate', value: 'intermediate' },
    { label: 'Advanced', value: 'advanced' },
  ];

  return (
    <DialogContent>
      <form
        noValidate
        className={cn(
          'generic-form h-[80vh] gap-y-6 overflow-y-auto',
          className,
        )}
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
          label="Burmese Definitions"
        />

        <FormSelectField
          selectList={PartOfSpeechList}
          label="Part of Speech"
          description="a group of words that share the same grammatical function and properties in a sentence."
          name="partOfSpeech"
          control={form.control}
          placeholder="Select Part Of Speech"
        />

        <FormSelectField
          selectList={DifficultyList}
          label="Difficulty Levels"
          name="difficulty"
          control={form.control}
          placeholder="Select level of difficulty"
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
