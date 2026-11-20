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
import { useForm, useWatch, type SubmitHandler } from 'react-hook-form';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../ui/card';
import { useEffect, useState } from 'react';
import { FormTextField } from './FormTextField';
import { SubmitButton } from '../shared/SubmitButton';
import { Field, FieldSeparator } from '../ui/field';
import { FormOTPField } from './FormOTPField';
import { SlRefresh } from 'react-icons/sl';
import { clsx } from 'cn';
import { PasswordChecker } from '../shared/PasswordChecker';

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
}: ForgetPasswordFormProps) => {
  const [isRequestSent, setIsRequestSent] = useState<boolean>(false);
  const [isVerified, setIsVerified] = useState<boolean>(false);

  const [secondLeft, setSecondLeft] = useState<number>(0);
  const hasCooldown = secondLeft > 0;

  useEffect(() => {
    if (secondLeft <= 0) return;

    const timeout = setTimeout(() => {
      setSecondLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timeout);
  }, [secondLeft]);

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
      confirmPassword: '',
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

  const submitResetPasswordForm: SubmitHandler<ResetPasswordFormInput> = async (
    data,
  ) => {
    await resetPasswordAction(data);
    RequestPasswordResetForm.reset();
    CheckVerificationForm.reset();
    ResetPasswordForm.reset();

    setIsRequestSent(false);
    setIsVerified(false);
  };

  const email = useWatch({
    name: 'email',
    control: RequestPasswordResetForm.control,
  });

  const password = useWatch({
    name: 'password',
    control: ResetPasswordForm.control,
  });

  const handleResendRequest = async () => {
    if (hasCooldown) return;

    await submitRequestPasswordResetForm({ email });
    setSecondLeft(30);
  };

  if (!isRequestSent && !isVerified) {
    return (
      <Card className="form-card md:min-w-100">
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
      <Card className="form-card md:min-w-100">
        <CardHeader>
          <CardTitle className="form-title">Input OTP</CardTitle>
          <CardDescription>
            We&apos;ve sent an OTP to your email{' '}
            <span className="text-accent">{email}</span>
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form
            noValidate
            className="generic-form"
            onSubmit={CheckVerificationForm.handleSubmit(
              submitCheckVerificationFrom,
            )}
          >
            <FormOTPField
              name="otp"
              control={CheckVerificationForm.control}
              label="Verification Code"
            />

            <div className="flex items-center justify-between gap-y-2">
              <button
                className={clsx(
                  'flex items-center gap-x-1 underline',
                  hasCooldown && 'text-muted',
                )}
                type="button"
                onClick={handleResendRequest}
                disabled={hasCooldown}
              >
                <span>
                  <SlRefresh />
                </span>
                <span>Resend Code</span>
              </button>

              {hasCooldown && (
                <p>
                  You can send the request again in
                  <span className="text-accent"> {secondLeft} </span> seconds.
                </p>
              )}
            </div>

            <Field orientation="horizontal">
              <SubmitButton
                isPending={CheckVerificationForm.formState.isSubmitting}
              >
                Verify
              </SubmitButton>
            </Field>
          </form>
        </CardContent>
      </Card>
    );
  }

  if (isRequestSent && isVerified) {
    return (
      <Card className="form-card min-w-100">
        <CardHeader>
          <CardTitle className="form-title">Reset Your Password</CardTitle>
        </CardHeader>

        <CardContent>
          <form
            noValidate
            className="generic-form"
            onSubmit={ResetPasswordForm.handleSubmit(submitResetPasswordForm)}
          >
            <FormTextField
              name="password"
              control={ResetPasswordForm.control}
              label="New Password"
              type="password"
              data-testid="password"
            />

            <FormTextField
              name="confirmPassword"
              control={ResetPasswordForm.control}
              label="Confirm New Password"
              type="password"
              data-testid="confirm"
            />

            <FieldSeparator />

            <PasswordChecker password={password} />

            <FieldSeparator />

            <Field orientation="horizontal">
              <SubmitButton
                isPending={ResetPasswordForm.formState.isSubmitting}
              >
                Set New Password
              </SubmitButton>
            </Field>
          </form>
        </CardContent>
      </Card>
    );
  }
};
