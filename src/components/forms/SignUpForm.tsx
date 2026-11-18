'use client';

import type { SocialProviders } from '@/lib/types';
import { SignUpFormSchema, type SignUpFormInput } from '@/lib/zod-schema';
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
import { Field, FieldSeparator } from '../ui/field';
import { SubmitButton } from '../shared/SubmitButton';
import { SocialSignIn } from './SocialSignIn';
import Link from 'next/link';

type SignUpFormProps = {
  className?: string;
  action: (data: SignUpFormInput) => Promise<void>;
  socialSignInAction: (strategy: SocialProviders) => Promise<void>;
};

export const SignUpForm = ({
  className,
  action,
  socialSignInAction,
}: SignUpFormProps): React.JSX.Element => {
  const form = useForm<SignUpFormInput>({
    resolver: zodResolver(SignUpFormSchema),
    defaultValues: {
      name: '',
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const { isSubmitting } = form.formState;

  const onSubmit: SubmitHandler<SignUpFormInput> = async (data) => {
    await action(data);
    form.reset();
  };

  return (
    <Card className={twMerge(clsx('form-card', className))}>
      <CardHeader>
        <CardTitle className="form-title">Sign Up</CardTitle>
        <CardDescription>Let&apos;s plant your first word 🌱</CardDescription>
      </CardHeader>

      <CardContent>
        <form
          noValidate
          className="generic-form"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <FormTextField
            name="name"
            label="Full Name"
            type="text"
            autoComplete="name"
            control={form.control}
            placeholder="John Doe"
          />

          <FormTextField
            name="username"
            label="What should we call you?"
            type="text"
            control={form.control}
            placeholder="Your nickname or username"
          />

          <FormTextField
            name="email"
            label="Email"
            type="email"
            control={form.control}
            placeholder="johndoe@mail.com"
          />

          <FormTextField
            name="password"
            label="Password"
            type="password"
            control={form.control}
            data-testid="password"
          />

          <FormTextField
            name="confirmPassword"
            label="Confirm Password"
            type="password"
            control={form.control}
          />

          <Field orientation={'horizontal'}>
            <SubmitButton isPending={isSubmitting} className="w-25">
              Sign Up
            </SubmitButton>
          </Field>

          <FieldSeparator className="my-2">Or sign in with</FieldSeparator>

          <SocialSignIn action={socialSignInAction} />
        </form>
      </CardContent>

      <CardFooter>
        <p>
          Already have an account?{' '}
          <Link href={'/sign-in'} className="hover:text-accent underline">
            Sign in
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
};
