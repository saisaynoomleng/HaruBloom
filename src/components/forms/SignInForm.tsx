'use client';

import { SignInFormSchema, type SignInFormInput } from '@/lib/zod-schema';
import { zodResolver } from '@hookform/resolvers/zod';
import type React from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../ui/card';
import { clsx, twMerge } from 'cn';
import { FormTextField } from './FormTextField';
import Link from 'next/link';
import { Field, FieldSeparator } from '../ui/field';
import { SubmitButton } from '../shared/SubmitButton';
import { SocialSignIn } from './SocialSignIn';
import type { SocialProviders } from '@/lib/types';
import { FormCheckboxField } from './FormCheckboxField';

type SignInFormProps = {
  className?: string;
  action: (data: SignInFormInput) => Promise<void>;
  socialSignInAction: (strategy: SocialProviders) => Promise<void>;
};

export const SignInForm = ({
  className,
  action,
  socialSignInAction,
}: SignInFormProps): React.JSX.Element => {
  const form = useForm<SignInFormInput>({
    resolver: zodResolver(SignInFormSchema),
    defaultValues: {
      username: '',
      password: '',
      remember: false,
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
        <CardTitle className="form-title">Sign In</CardTitle>
        <CardDescription>
          <p>Welcome back!🌸</p>
          <p>Your words missed you.</p>
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form
          noValidate
          className="generic-form"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <FormTextField
            name="username"
            label="Username"
            type="text"
            control={form.control}
          />

          <FormTextField
            name="password"
            label="Password"
            type="password"
            control={form.control}
            autoComplete="current-password"
          />

          <div className="flex items-center justify-between">
            <FormCheckboxField
              name="remember"
              label="Remember Me"
              control={form.control}
            />

            <Link
              href="/reset-password"
              className="hover:text-accent self-end underline"
            >
              Forget Password
            </Link>
          </div>

          <Field orientation={'horizontal'}>
            <SubmitButton isPending={isSubmitting}>Sign In</SubmitButton>
          </Field>

          <FieldSeparator className="my-2">Or Sign in with</FieldSeparator>

          <SocialSignIn action={socialSignInAction} />
        </form>
      </CardContent>

      <CardFooter>
        <p>
          New here?{' '}
          <Link href="/sign-up" className="hover:text-accent underline">
            Create an account
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
};
