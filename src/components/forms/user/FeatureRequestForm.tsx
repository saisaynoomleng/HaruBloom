'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import type { ActionResponseWithData } from '@/lib/types';
import {
  FeatureRequestFormSchema,
  type FeatureRequestFormInput,
} from '@/lib/zod-schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { clsx, twMerge } from 'cn';
import type React from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { FormTextField } from '../FormTextField';
import { FormSelectField } from '../FormSelectField';
import { FormTextareaField } from '../FormTextareaField';
import { Field } from '@/components/ui/field';
import { SubmitButton } from '@/components/shared/SubmitButton';

type FeatureRequestFormProps = {
  className?: string;
  action: (
    data: FeatureRequestFormInput,
  ) => Promise<ActionResponseWithData<FeatureRequestFormInput>>;
};

type Category = {
  label: string;
  value: string;
};

export const FeatureRequestForm = ({
  className,
  action,
}: FeatureRequestFormProps): React.JSX.Element => {
  const form = useForm<FeatureRequestFormInput>({
    resolver: zodResolver(FeatureRequestFormSchema),
    defaultValues: {
      title: '',
      body: '',
      category: 'other',
    },
  });

  const { isSubmitting } = form.formState;

  const onSubmit: SubmitHandler<FeatureRequestFormInput> = async (data) => {
    await action(data);
    form.reset();
  };

  const CATEGORIES: Category[] = [
    { label: 'AI Chat & Conversation', value: 'ai_chat_and_conversation' },
    { label: 'Grammar & Vocabulary', value: 'grammar_and_vocabulary' },
    { label: 'Speaking & Pronunciation', value: 'speaking_and_pronunciation' },
    {
      label: 'Flashcards & Learning Tools',
      value: 'flashcards_and_learning_tools',
    },
    { label: 'Dashboard & Progress', value: 'dashboard_and_progress' },
    { label: 'Other', value: 'other' },
  ];

  return (
    <Card className={twMerge(clsx('dashboard-section', className))}>
      <CardHeader>
        <CardTitle className="form-title">Tell us about it</CardTitle>
        <CardDescription>
          Your ideas help{' '}
          <span className="text-accent font-semibold">HaruBloom</span> grow!
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form
          noValidate
          className="generic-form"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <FormTextField
            name="title"
            control={form.control}
            label="Title"
            placeholder="Add a pronunciation practice feature"
            type="text"
          />

          <FormSelectField
            selectList={CATEGORIES}
            name="category"
            label="Category"
            control={form.control}
          />

          <FormTextareaField
            name="body"
            label="Description"
            minLength={10}
            maxLength={10000}
            control={form.control}
            placeholder="What whould you like to see?"
          />

          <Field orientation={'horizontal'}>
            <SubmitButton isPending={isSubmitting}>
              Request Feature
            </SubmitButton>
          </Field>
        </form>
      </CardContent>
    </Card>
  );
};
