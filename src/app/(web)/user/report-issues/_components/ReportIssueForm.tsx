'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { clsx, twMerge } from 'cn';
import type React from 'react';
import { type SubmitHandler, useForm } from 'react-hook-form';
import { SubmitButton } from '@/components/shared/SubmitButton';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Field } from '@/components/ui/field';
import type { ActionResponse } from '@/lib/types';
import {
  type ReportIssueFormInput,
  ReportIssueFormSchema,
} from '@/lib/validations.schema';
import { FormTextField } from '@/components/forms/FormTextField';
import { FormSelectField } from '@/components/forms/FormSelectField';
import { FormTextareaField } from '@/components/forms/FormTextareaField';
import { FormImageInputField } from '@/components/forms/FormImageInputField';

type ReportIssueFormProps = {
  className?: string;
  action: (data: ReportIssueFormInput) => Promise<ActionResponse>;
};

type Category = {
  label: string;
  value: string;
};

export const ReportIssueForm = ({
  className,
  action,
}: ReportIssueFormProps): React.JSX.Element => {
  const form = useForm<ReportIssueFormInput>({
    resolver: zodResolver(ReportIssueFormSchema),
    defaultValues: {
      title: '',
      body: '',
      category: 'other',
      image: null,
    },
  });

  const { isSubmitting } = form.formState;

  const onSubmit: SubmitHandler<ReportIssueFormInput> = async (data) => {
    await action(data);
    form.reset();
  };

  const CATEGORIES: Category[] = [
    { label: 'AI Chat & Conversation', value: 'ai_chat_and_conversation' },
    { label: 'Account & Authentication', value: 'account_and_authentication' },
    { label: 'Subscription & Billing', value: 'subscription_and_billing' },
    {
      label: 'Flashcards & Learning Tools',
      value: 'flashcards_and_learning_tools',
    },
    { label: 'UI & Design', value: 'ui_and_design' },
    { label: 'Other', value: 'other' },
  ];

  return (
    <Card className={twMerge(clsx('dashboard-section', className))}>
      <CardHeader>
        <CardTitle className="form-title">Something not working?</CardTitle>
      </CardHeader>

      <CardContent>
        <form
          noValidate
          className="generic-form"
          onSubmit={form.handleSubmit(onSubmit)}
          encType="multipart/form-data"
        >
          <FormTextField
            name="title"
            label="Title"
            placeholder="Summarize button is not working"
            control={form.control}
            type="text"
          />

          <FormSelectField
            name="category"
            control={form.control}
            selectList={CATEGORIES}
            label="Category"
          />

          <FormTextareaField
            name="body"
            minLength={10}
            maxLength={10000}
            label="Description"
            control={form.control}
          />

          <FormImageInputField
            name="image"
            control={form.control}
            label="Upload an image"
            useAs="upload"
            description="A screenshot can help us understand what's going wrong and fix it faster."
          />

          <Field orientation={'horizontal'}>
            <SubmitButton isPending={isSubmitting}>Report Issue</SubmitButton>
          </Field>
        </form>
      </CardContent>
    </Card>
  );
};
