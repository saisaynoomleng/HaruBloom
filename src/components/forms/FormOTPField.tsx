'use client';

import type React from 'react';
import type { Path, FieldValues, Control } from 'react-hook-form';
import { Controller } from 'react-hook-form';
import { Field, FieldLabel, FieldDescription, FieldError } from '../ui/field';
import { useId } from 'react';
import { clsx, twMerge } from 'cn';
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from '../ui/input-otp';
import { REGEXP_ONLY_DIGITS } from 'input-otp';

type FormOTPFieldProps<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T>;

  className?: string;
  label?: string;
  description?: string;
};

export const FormOTPField = <T extends FieldValues>({
  name,
  control,
  label = 'Verification Code',
  description,
  className,
}: FormOTPFieldProps<T>): React.JSX.Element => {
  const id = useId();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field
          data-invalid={fieldState.invalid}
          className={twMerge(clsx('w-fit', className))}
        >
          <FieldLabel htmlFor={id}>{label}</FieldLabel>
          {description && <FieldDescription>{description}</FieldDescription>}

          <InputOTP
            name={field.name}
            value={field.value}
            onChange={field.onChange}
            id={id}
            maxLength={6}
            pattern={REGEXP_ONLY_DIGITS}
          >
            <InputOTPGroup>
              <InputOTPSlot aria-invalid={fieldState.invalid} index={0} />
              <InputOTPSlot aria-invalid={fieldState.invalid} index={1} />
              <InputOTPSlot aria-invalid={fieldState.invalid} index={2} />
            </InputOTPGroup>

            <InputOTPSeparator />

            <InputOTPGroup>
              <InputOTPSlot aria-invalid={fieldState.invalid} index={3} />
              <InputOTPSlot aria-invalid={fieldState.invalid} index={4} />
              <InputOTPSlot aria-invalid={fieldState.invalid} index={5} />
            </InputOTPGroup>
          </InputOTP>

          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  );
};
