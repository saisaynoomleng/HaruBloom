'use client';

import {
  CheckVerificationFormSchema,
  RequestPasswordResetFormSchema,
  ResetPasswordFormSchema,
  type CheckVerificationFormInput,
  type RequestPasswordResetFormInput,
  type ResetPasswordFormInput,
} from '@/lib/zod-schema';
import { zodResolver } from '@hookform/resolvers/zod';
import type React from 'react';
import {
  useForm,
  useWatch,
  type SubmitHandler,
  type UseFormReturn,
} from 'react-hook-form';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../ui/card';
import { useState } from 'react';
import { FormTextField } from './FormTextField';
import { Field } from '../ui/field';
import { SubmitButton } from '../shared/SubmitButton';

type ForgetPasswordFormProps = {
  requestPasswordResetAction: (
    data: RequestPasswordResetFormInput,
  ) => Promise<void>;
  checkVerificationAction: (data: CheckVerificationFormInput) => Promise<void>;
  resetPasswordAction: (data: ResetPasswordFormInput) => Promise<void>;
};

export const ForgetPasswordForm = ({
  requestPasswordResetAction,
  checkVerificationAction,
  resetPasswordAction,
}: ForgetPasswordFormProps): React.JSX.Element => {
  const [isRequestSent, setIsRequestSent] = useState<boolean>(false);
  const [isVerified, setIsVerified] = useState<boolean>(false);

  const RequestPasswordResetForm = useForm<RequestPasswordResetFormInput>({
    resolver: zodResolver(RequestPasswordResetFormSchema),
    defaultValues: {
      email: '',
    },
  });

  const CheckVerificationForm = useForm<CheckVerificationFormInput>({
    resolver: zodResolver(CheckVerificationFormSchema),
    defaultValues: {
      email: '',
      type: 'forget-password',
      otp: '',
    },
  });

  const ResetPasswordForm = useForm<ResetPasswordFormInput>({
    resolver: zodResolver(ResetPasswordFormSchema),
    defaultValues: {
      email: '',
      otp: '',
      password: '',
      confirmPassowrd: '',
    },
  });

  const submitRequestPasswordResetForm: SubmitHandler<
    RequestPasswordResetFormInput
  > = async (data) => {
    await requestPasswordResetAction(data);
    CheckVerificationForm.setValues({ email });

    setIsRequestSent(true);
  };

  const submitCheckVerificationFrom: SubmitHandler<
    CheckVerificationFormInput
  > = async (data) => {
    await checkVerificationAction(data);
    ResetPasswordForm.setValues({ email, otp: data.otp });

    setIsVerified(true);
  };

  const email = useWatch({
    name: 'email',
    control: RequestPasswordResetForm.control,
  });

  if (!isRequestSent && !isVerified) {
    return (
      <Card className="form-card">
        <CardHeader>
          <CardTitle className="form-title">Reset Passowrd</CardTitle>
          <CardDescription>
            <p>Make a new password 🔑</p>
            <p>Pick something new that's easy for you to remember.</p>
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form
            noValidate
            className="generic-form"
            onSubmit={RequestPasswordResetForm.handleSubmit(
              submitRequestPasswordResetForm,
            )}
          >
            <FormTextField
              name="email"
              control={RequestPasswordResetForm.control}
              label="Email"
              type="email"
            />

            <Field orientation={'horizontal'}>
              <SubmitButton
                isPending={RequestPasswordResetForm.formState.isSubmitting}
              >
                Request OTP
              </SubmitButton>
            </Field>
          </form>
        </CardContent>
      </Card>
    );
  }

  if (isRequestSent && !isVerified) {
    return (
      <Card className="form-card">
        <CardHeader>
          <CardTitle className="form-title">Input OTP</CardTitle>
          <CardDescription>
            We&apos;ve sent an OTP to your email{' '}
            <span className="text-accent">{email}</span>
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form noValidate className="generic-form"></form>
        </CardContent>
      </Card>
    );
  }
};
