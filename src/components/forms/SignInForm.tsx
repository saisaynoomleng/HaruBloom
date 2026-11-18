'use client';

import { SignInFormSchema, type SignInFormInput } from '@/lib/zod-schema';
import { zodResolver } from '@hookform/resolvers/zod';
import type React from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../ui/card';
import { clsx, twMerge } from 'cn';
import { FormTextField } from './FormTextField';
import Link from 'next/link';
import { Field, FieldSeparator } from '../ui/field';
import { SubmitButton } from '../shared/SubmitButton';

type SignInFormProps = {
  className?: string;
  action: (data: SignInFormInput) => Promise<void>;
};

export const SignInForm = ({
  className,
  action,
}: SignInFormProps): React.JSX.Element => {
  const form = useForm<SignInFormInput>({
    resolver: zodResolver(SignInFormSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const { isSubmitting } = form.formState;

  const onSubmit: SubmitHandler<SignInFormInput> = async (data) => {
    await action(data);
    form.reset();
  };

  return (
    <Card className={twMerge(clsx('form-card', className))}>
      <CardHeader>
        <CardTitle>Sign In</CardTitle>
        <CardDescription>
          Welcome back! Your words missed you.🌸
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form
          noValidate
          className="generic-form"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <FormTextField
            name="email"
            label="Email"
            type="email"
            control={form.control}
          />

          <FormTextField
            name="password"
            label="Password"
            type="password"
            control={form.control}
          />

          <Link
            href="/reset-password"
            className="text-accent self-end underline"
          >
            Forget Password
          </Link>

          <Field orientation={'horizontal'}>
            <SubmitButton isPending={isSubmitting}>Sign In</SubmitButton>
          </Field>

          <FieldSeparator className="my-2">Or Sign in with</FieldSeparator>
        </form>
      </CardContent>
    </Card>
  );
};
