'use client';

import type { SocialProviders } from '@/lib/types';
import { SignUpFormSchema, type SignUpFormInput } from '@/lib/zod-schema';
import { zodResolver } from '@hookform/resolvers/zod';
import type React from 'react';
import { useForm, useWatch, type SubmitHandler } from 'react-hook-form';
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
import { UsernameChecker } from '../shared/UsernameChecker';
import { PasswordChecker } from '../shared/PasswordChecker';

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
  const username = useWatch({ name: 'username', control: form.control });
  const password = useWatch({ name: 'password', control: form.control });

  const onSubmit: SubmitHandler<SignUpFormInput> = async (data) => {
    await action(data);
    form.reset();
  };

  return (
    <Card className={twMerge(clsx('form-card', className))}>
      <CardHeader>
        <CardTitle className="form-title">Sign Up</CardTitle>
        <CardDescription>
          <p>Let&apos;s plant your first word 🌱</p>
          <p>Make an account and start growing your English.</p>
        </CardDescription>
      </CardHeader>

      <CardContent className="grid gap-y-4 md:grid-cols-2 md:justify-between md:gap-x-8">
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
            autoComplete="new-password"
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

        <div className="hidden flex-col justify-between gap-y-4 md:flex md:gap-y-6">
          <div className="space-y-4">
            <p className="font-header text-fs-500 font-semibold">
              Username Rules
            </p>

            <UsernameChecker username={username} />
          </div>

          <div className="space-y-4">
            <p className="font-header text-fs-500 font-semibold">
              Password Rules
            </p>

            <PasswordChecker password={password} />
          </div>
        </div>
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
