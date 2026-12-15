'use client';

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
import { cn } from 'cn';
import type React from 'react';
import {
  Controller,
  useWatch,
  type SubmitHandler,
  type UseFormReturn,
} from 'react-hook-form';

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

  const examples = useWatch({ control: form.control, name: 'examples' });

  const addExample = () => {
    form.setValue('examples', [...examples, ''], {
      shouldDirty: true,
    });
  };

  const removeExample = (index: number) => {
    form.setValue(
      'examples',
      examples.filter((_, i) => i !== index),
      { shouldDirty: true },
    );
  };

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

        <FormTextareaField
          name="definitionInEnglish"
          control={form.control}
          label="Definition in English"
          maxLength={5000}
        />

        <FormTextareaField
          name="definitionInBurmese"
          control={form.control}
          label="Definition in Burmese"
          maxLength={5000}
        />

        <FormCheckboxField
          name="isFeatured"
          control={form.control}
          label="Add to Featured list"
        />

        <Field>
          <FieldLabel>Examples</FieldLabel>

          {examples.map((example, i) => (
            <div key={i} className="flex items-center gap-2">
              <Controller
                name={`examples.${i}`}
                control={form.control}
                render={({ field, fieldState }) => (
                  <Input
                    {...field}
                    value={field.value ?? ''}
                    placeholder="Write an example sentence"
                    aria-invalid={fieldState.invalid}
                  />
                )}
              />

              <Button
                type="button"
                variant="outline"
                onClick={() => removeExample(i)}
              >
                Remove
              </Button>
            </div>
          ))}

          <Button type="button" variant="outline" onClick={addExample}>
            Add Example
          </Button>
        </Field>

        <Field orientation={'horizontal'}>
          <SubmitButton isPending={isSubmitting} onClick={() => setOpen(false)}>
            {submitLabel}
          </SubmitButton>
        </Field>
      </form>
    </DialogContent>
  );
};
